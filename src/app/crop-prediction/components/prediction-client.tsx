"use client";

import { useState, useCallback } from 'react';
import RecommendationDisplay from './recommendation-display';
import { getAutoRecommendation, savePrediction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import type { AutoCropRecommenderOutput } from '@/ai/flows/auto-crop-recommender-schemas';
import { Loader2, LocateFixed, Map, Type } from 'lucide-react';
import MapPicker from './map-picker';
import { Card, CardContent } from '@/components/ui/card';
import LocationConfirmation from './location-confirmation';
import AddressForm from './address-form';


type RecommendationResult = AutoCropRecommenderOutput;
type View = 'options' | 'loading' | 'results' | 'map_picker' | 'confirm_location' | 'address_form';
type Coords = { lat: number; lng: number };


export default function PredictionClient() {
  const [recommendationResult, setRecommendationResult] = useState<RecommendationResult | null>(null);
  const [view, setView] = useState<View>('options');
  const [loadingMessage, setLoadingMessage] = useState("Getting your location...");
  const [permissionDenied, setPermissionDenied] = useState(false);
  const [detectedCoords, setDetectedCoords] = useState<Coords | null>(null);
  const { toast } = useToast();

  const handleAutomaticPrediction = useCallback(async () => {
    setView('loading');
    setLoadingMessage("Getting your location...");
    try {
      setPermissionDenied(false);

      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 10000 });
      });
      const { latitude, longitude } = position.coords;
      
      setDetectedCoords({ lat: latitude, lng: longitude });
      setView('confirm_location');

    } catch (err: any) {
      console.error(err);
      let description = "Could not fetch data or predict crop. Please try again.";
      if (err.name === 'GeolocationPositionError' && err.code === 1) {
          description = "Location access was denied. Please enable location permissions in your browser settings to use this feature.";
          setPermissionDenied(true);
      }
      
      toast({
        variant: "destructive",
        title: "Location Failed",
        description: description,
      });
      setView('options');
    }
  }, [toast]);
  
  const runPrediction = async (coords: Coords) => {
    setView('loading');
    setLoadingMessage("Fetching real-time weather & analyzing conditions...");
    
    try {
      const result = await getAutoRecommendation({
        latitude: coords.lat,
        longitude: coords.lng,
      });

      setRecommendationResult(result);
      setView('results');

      if (result && result.recommendations.length > 0) {
        await savePrediction(result);
      }
    } catch (err: any) {
       console.error(err);
        let description = "Could not fetch data for the specified location. Please try again.";
        if (err.message.includes("OpenWeatherMap API key")) {
            // This case is now handled by the fallback in the flow itself.
            // We just let the flow continue with mock data.
             const result = await getAutoRecommendation({ latitude: coords.lat, longitude: coords.lng });
             setRecommendationResult(result);
             setView('results');
             toast({
                 title: "Using Fallback Data",
                 description: "The weather service is not configured correctly. Using mock data instead.",
             });
             return;
        }

       toast({
        variant: "destructive",
        title: "Prediction Failed",
        description: description,
      });
      setView('options');
    }
  }


  const reset = () => {
    setRecommendationResult(null);
    setDetectedCoords(null);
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
  
  if (view === 'map_picker') {
    return <MapPicker onPredict={runPrediction} onBack={() => setView('options')} />
  }
  
  if (view === 'address_form') {
    return <AddressForm onPredict={runPrediction} onBack={() => setView('options')} />
  }

  if (view === 'confirm_location' && detectedCoords) {
    return <LocationConfirmation coords={detectedCoords} onConfirm={() => runPrediction(detectedCoords)} onBack={() => setView('options')} />
  }

  return (
     <Card className="w-full max-w-5xl mx-auto">
      <CardContent className="p-8 grid md:grid-cols-3 gap-8 items-center">
        <div className="flex flex-col items-center text-center space-y-4 p-4 rounded-lg border-2 border-dashed h-full">
            <h2 className="text-2xl font-headline">Automatic Prediction</h2>
            <p className="text-muted-foreground flex-1">Use your device's location to get real-time, hyperlocal crop recommendations.</p>
            <Button onClick={handleAutomaticPrediction} className="w-full">
                <LocateFixed className="mr-2" />
                Use My Current Location
            </Button>
            {permissionDenied && <p className="text-xs text-destructive">Enable location permissions to use this feature.</p>}
        </div>
        <div className="flex flex-col items-center text-center space-y-4 p-4 rounded-lg border-2 border-dashed h-full">
            <h2 className="text-2xl font-headline">Select on Map</h2>
            <p className="text-muted-foreground flex-1">Pinpoint your farm on a map to get recommendations for a specific location.</p>
            <Button onClick={() => setView('map_picker')} variant="secondary" className="w-full">
                <Map className="mr-2" />
                Select on Map
            </Button>
        </div>
         <div className="flex flex-col items-center text-center space-y-4 p-4 rounded-lg border-2 border-dashed h-full">
            <h2 className="text-2xl font-headline">Enter Address</h2>
            <p className="text-muted-foreground flex-1">Enter a Pincode, City, or State to get recommendations for that area.</p>
            <Button onClick={() => setView('address_form')} variant="secondary" className="w-full">
                <Type className="mr-2" />
                Enter Address Manually
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
