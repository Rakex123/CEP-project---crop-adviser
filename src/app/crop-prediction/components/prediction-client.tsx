"use client";

import { useState, useEffect, useCallback } from 'react';
import RecommendationDisplay from './recommendation-display';
import { savePrediction, getAutoRecommendation } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import type { AutoCropRecommenderOutput } from '@/ai/flows/auto-crop-recommender-schemas';
import { Loader2, LocateFixed } from 'lucide-react';

export type PredictionInputs = {
  temperature: number;
  humidity: number;
  rainfall: number;
  soilType: 'Loamy' | 'Clayey' | 'Sandy' | 'Black Cotton' | 'Alluvial';
};

// The Recommendation type should match the output of our AI flow
type Recommendation = AutoCropRecommenderOutput;

export default function PredictionClient() {
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const [loading, setLoading] = useState(true); // Start loading on mount
  const [loadingMessage, setLoadingMessage] = useState("Getting your location...");
  const [permissionDenied, setPermissionDenied] = useState(false);
  const { toast } = useToast();

  const fetchAndPredict = useCallback(async () => {
    setRecommendation(null);
    try {
      setLoading(true);
      setPermissionDenied(false);

      // 1️⃣ Get user location
      setLoadingMessage("Getting your location...");
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject);
      });
      const { latitude, longitude } = position.coords;

      // 2️⃣ Call AI backend server action
      setLoadingMessage("Fetching real-time weather & analyzing conditions...");
      const result = await getAutoRecommendation({ latitude, longitude });
      
      setRecommendation(result);

      // 3️⃣ Save prediction
      await savePrediction({
        crop: result.crop.name,
        inputs: result.inputs,
        reason: result.reason,
        confidence: result.confidence,
      });

    } catch (err: any) {
      console.error(err);
      let description = "Could not fetch data or predict crop. Please try again.";
      if (err.name === 'GeolocationPositionError' && err.code === 1) {
          description = "Location access was denied. Please enable location permissions in your browser settings to use this feature.";
          setPermissionDenied(true);
      } else if (err.message.includes("API key")) {
          description = "The weather service is not configured. Please contact the administrator.";
      }
      
      toast({
        variant: "destructive",
        title: "Prediction Failed",
        description: description,
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  const handleRetry = () => {
    fetchAndPredict();
  };

  // Run automatically on page load
  useEffect(() => {
    fetchAndPredict();
  }, [fetchAndPredict]);
  

  if (loading) {
    return (
      <div className="text-center py-20 flex flex-col items-center justify-center space-y-4">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="text-lg font-semibold text-muted-foreground">{loadingMessage}</p>
      </div>
    );
  }

  if (recommendation) {
    return (
      <div className="flex flex-col items-center">
        <RecommendationDisplay recommendation={recommendation} />
        <Button onClick={handleRetry} className="mt-8">
          Make Another Prediction
        </Button>
      </div>
    );
  }

  return (
     <div className="text-center py-20 flex flex-col items-center justify-center">
        {permissionDenied ? (
            <>
                <p className="text-lg font-semibold mb-4">Location access is required for automatic predictions.</p>
                <Button onClick={handleRetry}>
                    <LocateFixed className="mr-2 h-4 w-4" />
                    Retry Getting Location
                </Button>
            </>
        ) : (
             <div className="flex flex-col items-center justify-center space-y-4">
                <p className="text-lg font-semibold text-muted-foreground">Prediction failed. Would you like to try again?</p>
                <Button onClick={handleRetry}>
                    Retry Prediction
                </Button>
            </div>
        )}
    </div>
  );
}
