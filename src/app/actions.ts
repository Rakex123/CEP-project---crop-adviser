"use server";

import { agriBotCropQuery } from "@/ai/flows/agri-bot-crop-query";
import { agriBotGeneralAdvice } from "@/ai/flows/agri-bot-general-advice";
import { agriBotIntelligentSearch } from "@/ai/flows/agri-bot-intelligent-search";
import { agriBotItemDetails } from "@/ai/flows/agri-bot-item-details";
import { autoCropRecommender } from "@/ai/flows/auto-crop-recommender";
import type { AgriBotIntelligentSearchOutput } from "@/ai/flows/agri-bot-intelligent-search-schemas";
import type { AgriBotItemDetailsOutput } from "@/ai/flows/agri-bot-intelligent-search-schemas";
import type { AutoCropRecommenderOutput } from "@/ai/flows/auto-crop-recommender-schemas";


export async function getAutoRecommendation(coords: { latitude: number; longitude: number; }): Promise<AutoCropRecommenderOutput> {
  const result = await autoCropRecommender({
    latitude: coords.latitude,
    longitude: coords.longitude,
  });
  return result;
}


export async function askAgriBot(query: string): Promise<string> {
  const adviceKeywords = ["advice", "soil", "weather", "rainfall", "temperature", "recommend"];
  const isAdviceQuery = adviceKeywords.some(keyword => query.toLowerCase().includes(keyword));

  try {
    if (isAdviceQuery) {
      const result = await agriBotGeneralAdvice({
        query: query,
        weatherPatterns: "User has not specified weather. Assume moderate conditions.",
        soilType: "User has not specified soil type. Assume loamy soil.",
      });
      return result.advice;
    } else {
      const result = await agriBotCropQuery({ query });
      return result.answer;
    }
  } catch (error) {
    console.error("Error with AgriBot:", error);
    return "I'm sorry, but I'm having trouble connecting to my knowledge base right now. Please try again later.";
  }
}

export async function runIntelligentSearch(query: string): Promise<AgriBotIntelligentSearchOutput> {
    try {
        const result = await agriBotIntelligentSearch({ query });
        return result;
    } catch (error) {
        console.error("Error with intelligent search:", error);
        return {
            suggestions: [
                { title: "Try searching for a crop", query: "rice" },
                { title: "Ask about crop types", query: "types of wheat" },
                { title: "Search by location", query: "cotton in maharashtra" }
            ],
            results: [],
        }
    }
}


export async function savePrediction(predictionData: AutoCropRecommenderOutput) {
  // This is a placeholder. In a real app, you would save to a database.
  // We'll log the top recommendation
  const topCrop = predictionData.recommendations[0];
  if(topCrop) {
      console.log("Saving prediction (prototype):", {
          crop: topCrop.crop.name,
          inputs: predictionData.inputs,
          reason: topCrop.reasoning,
          confidence: topCrop.confidence,
      });
  }
  // In a real implementation you might have:
  /*
  const user = auth.currentUser;
  if (!user) {
    throw new Error("You must be logged in to save predictions.");
  }
  
  try {
    await addDoc(collection(db, "users", user.uid, "predictions"), {
      ...predictionData,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("Error saving prediction to Firestore: ", error);
    throw new Error("Failed to save prediction.");
  }
  */
 return Promise.resolve();
}


export async function getItemDetails(
  type: 'crop' | 'pesticide' | 'variety' | 'location_summary',
  id: string,
  itemName: string
): Promise<AgriBotItemDetailsOutput | null> {
  let itemDescription = `Details about ${itemName}`;
  const itemType = (type === 'variety' || type === 'location_summary') ? 'crop' : type;

  // You could fetch base data here if you had a DB
  // For now, we just pass the name and type to the AI.
  
  try {
    const details = await agriBotItemDetails({
      itemName: itemName,
      itemType: itemType,
      itemDescription: `Provide a detailed breakdown for "${itemName}". If it's a variety, compare it to other types. If it's a location summary, detail the crop's cultivation in that specific Indian region.`,
    });
    return details;
  } catch (error) {
    console.error(`Error getting details for ${id}:`, error);
    // Fallback to a simpler description if AI fails
    return {
      overview: `A detailed overview for ${itemName} is currently unavailable.`,
      cultivation_details: "Detailed cultivation information is currently unavailable.",
      pest_and_disease_management: "Pest and disease management information is currently unavailable.",
      market_information: "Market information is currently unavailable.",
    };
  }
}
