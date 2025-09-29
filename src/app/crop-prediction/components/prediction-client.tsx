"use client";

import { useState } from 'react';
import PredictionForm from './prediction-form';
import RecommendationDisplay from './recommendation-display';
import type { Crop } from '@/lib/crop-data';
import { crops } from '@/lib/crop-data';
import { savePrediction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';

export type PredictionInputs = {
  temperature: number;
  humidity: number;
  rainfall: number;
  soilType: 'Loamy' | 'Clayey' | 'Sandy' | 'Black Cotton' | 'Alluvial';
};

type Recommendation = {
  crop: Crop;
  reason: string;
  inputs: PredictionInputs;
};

export default function PredictionClient() {
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const { toast } = useToast();

  const handlePredict = (inputs: PredictionInputs) => {
    // Simple rule-based logic
    let bestCrop: Crop | null = null;
    let maxScore = -1;
    let reason = "No suitable crop found for the given conditions.";

    for (const crop of crops) {
      let score = 0;
      if (inputs.temperature >= crop.temperature.min && inputs.temperature <= crop.temperature.max) {
        score++;
      }
      if (inputs.humidity >= crop.humidity.min && inputs.humidity <= crop.humidity.max) {
        score++;
      }
      if (inputs.rainfall >= crop.rainfall.min && inputs.rainfall <= crop.rainfall.max) {
        score++;
      }
      if (crop.soil.includes(inputs.soilType)) {
        score += 2; // Soil is a strong factor
      }

      if (score > maxScore) {
        maxScore = score;
        bestCrop = crop;
      }
    }
    
    if (bestCrop) {
        if (maxScore > 3) {
            reason = `${bestCrop.name} is highly recommended. The temperature, rainfall, humidity, and soil type are all optimal for its growth.`;
        } else if (maxScore > 1) {
            reason = `${bestCrop.name} is a possible match. While not all conditions are perfect, it can tolerate the given environment.`;
        } else {
             reason = `While conditions are not ideal, ${bestCrop.name} is the most tolerant option among the available crops.`;
        }
    }

    if (bestCrop) {
      const newRecommendation = { crop: bestCrop, reason, inputs };
      setRecommendation(newRecommendation);
      // Save prediction (placeholder)
      savePrediction({ crop: bestCrop.name, inputs, reason }).catch(err => {
        toast({
          variant: "destructive",
          title: "Save Failed",
          description: "This is a prototype. Could not save prediction.",
        })
      });
    } else {
       toast({
          variant: "destructive",
          title: "No Recommendation",
          description: "Could not find a suitable crop for the provided conditions.",
        })
    }
  };

  const handleReset = () => {
    setRecommendation(null);
  };

  if (recommendation) {
    return (
      <div className="flex flex-col items-center">
        <RecommendationDisplay recommendation={recommendation} />
        <Button onClick={handleReset} className="mt-8">
          Make Another Prediction
        </Button>
      </div>
    );
  }

  return <PredictionForm onPredict={handlePredict} />;
}