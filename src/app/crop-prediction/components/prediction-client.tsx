"use client";

import { useState, useCallback } from 'react';
import RecommendationDisplay from './recommendation-display';
import { getAutoRecommendation, savePrediction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import type { AutoCropRecommenderOutput } from '@/ai/flows/auto-crop-recommender-schemas';
import { Loader2, LocateFixed, Edit } from 'lucide-react';
import PredictionForm from './prediction-form';
import type { PredictionFormInputs } from './prediction-form';
import { Card, CardContent } from '@/components/ui/card';

type RecommendationResult = AutoCropRecommenderOutput;
type View = 'options' | 'loading' | 'results' | 'manual_form';

export default function PredictionClient() {
  const [recommendationResult, setRecommendationResult] = useState<RecommendationResult | null>(null);
  const [view, setView] = useState<View>('options');
  const [loadingMessage, setLoadingMessage] = useState("Getting your location...");
  const [permissionDenied, setPermissionDenied] = useState(false);
  const { toast } = useToast();

  const handleAutomaticPrediction = useCallback(async () => {
    setRecommendationResult(null);
    setView('loading');
    try {
      setPermissionDenied(false);

      setLoadingMessage("Getting your location...");
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000 });
      });
      const { latitude, longitude } = position.coords;

      setLoadingMessage("Fetching real-time weather & analyzing conditions...");
      const result = await getAutoRecommendation({ latitude, longitude });
      
      setRecommendationResult(result);
      setView('results');

      if (result && result.recommendations.length > 0) {
        await savePrediction(result);
      }

    } catch (err: any) {
      console.error(err);
      let description = "Could not fetch data or predict crop. Please try again.";
      if (err.name === 'GeolocationPositionError' && err.code === 1) {
          description = "Location access was denied. Please enable location permissions in your browser settings to use this feature.";
          setPermissionDenied(true);
      } else if (err.message.includes("API key")) {
          description = "The weather service is not configured. Using mock data as a fallback.";
           // Continue with mock data
          const result = await getAutoRecommendation({ latitude: 20.5937, longitude: 78.9629 }); // Default to India
          setRecommendationResult(result);
          setView('results');
          toast({
            title: "Using Fallback Data",
            description,
          });
          return;
      }
      
      toast({
        variant: "destructive",
        title: "Prediction Failed",
        description: description,
      });
      setView('options'); // Go back to options on failure
    }
  }, [toast]);
  
  const handleManualPrediction = async (inputs: PredictionFormInputs) => {
    setView('loading');
    setLoadingMessage("Fetching weather & analyzing conditions for your location...");
    
    try {
      const result = await getAutoRecommendation({
        latitude: inputs.latitude,
        longitude: inputs.longitude,
      });

      setRecommendationResult(result);
      setView('results');

      if (result && result.recommendations.length > 0) {
        await savePrediction(result);
      }
    } catch (err: any) {
       console.error(err);
       toast({
        variant: "destructive",
        title: "Prediction Failed",
        description: "Could not fetch data for the specified location. Please check the coordinates and try again.",
      });
      setView('manual_form');
    }
  }

  const reset = () => {
    setRecommendationResult(null);
    setView('options');
  }

  if (view === 'loading') {
    return (
      <div className="text-center py-20 flex flex-col items-center justify-center space-y-4">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="text-lg font-semibold text-muted-foreground">{loadingMessage}</p>
      </div>
    );
  }

  if (view === 'results' && recommendationResult) {
    return (
      <div className="flex flex-col items-center">
        <RecommendationDisplay result={recommendationResult} />
        <Button onClick={reset} className="mt-8">
          Make Another Prediction
        </Button>
      </div>
    );
  }
  
  if (view === 'manual_form') {
    return <PredictionForm onPredict={handleManualPrediction} onBack={() => setView('options')} />
  }

  return (
     <Card className="w-full max-w-3xl mx-auto">
      <CardContent className="p-8 grid md:grid-cols-2 gap-8 items-center">
        <div className="flex flex-col items-center text-center space-y-4 p-4 rounded-lg border-2 border-dashed">
            <h2 className="text-2xl font-headline">Automatic Prediction</h2>
            <p className="text-muted-foreground">Use your device's location to get real-time, hyperlocal crop recommendations.</p>
            <Button onClick={handleAutomaticPrediction} className="w-full">
                <LocateFixed className="mr-2" />
                Use My Current Location
            </Button>
            {permissionDenied && <p className="text-xs text-destructive">Enable location permissions to use this feature.</p>}
        </div>
        <div className="flex flex-col items-center text-center space-y-4 p-4 rounded-lg border-2 border-dashed">
            <h2 className="text-2xl font-headline">Manual Location</h2>
            <p className="text-muted-foreground">Enter coordinates for your farm to get recommendations for a specific location.</p>
            <Button onClick={() => setView('manual_form')} variant="secondary" className="w-full">
                <Edit className="mr-2" />
                Enter Coordinates Manually
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
