"use server";

import { agriBotCropQuery } from "@/ai/flows/agri-bot-crop-query";
import { agriBotGeneralAdvice } from "@/ai/flows/agri-bot-general-advice";
import { agriBotItemDetails } from "@/ai/flows/agri-bot-item-details";
import type { AgriBotItemDetailsOutput } from "@/ai/flows/agri-bot-item-details";
import { crops } from "@/lib/crop-data";
import { pesticides } from "@/lib/pesticide-data";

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

export async function savePrediction(predictionData: { crop: string; inputs: any, reason: string }) {
  // This is a placeholder. In a real app, you would save to a database.
  console.log("Saving prediction (prototype):", predictionData);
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
  type: 'crop' | 'pesticide',
  id: string
): Promise<AgriBotItemDetailsOutput | null> {
  let item;
  if (type === 'crop') {
    item = crops.find(c => c.id === id);
  } else {
    item = pesticides.find(p => p.id === id);
  }

  if (!item) {
    return null;
  }

  try {
    const details = await agriBotItemDetails({
      itemName: item.name,
      itemType: type,
      itemDescription: item.description,
    });
    return details;
  } catch (error) {
    console.error(`Error getting details for ${id}:`, error);
    // Fallback to a simpler description if AI fails
    return {
      overview: item.description,
      cultivation_details: "Detailed cultivation information is currently unavailable.",
      pest_and_disease_management: "Pest and disease management information is currently unavailable.",
      market_information: "Market information is currently unavailable.",
    };
  }
}
