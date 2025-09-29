"use server";

import { agriBotCropQuery } from "@/ai/flows/agri-bot-crop-query";
import { agriBotGeneralAdvice } from "@/ai/flows/agri-bot-general-advice";
import { auth } from "@/lib/firebase";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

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
}
