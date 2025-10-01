'use server';
/**
 * @fileOverview An AI flow to automatically recommend a crop based on user location and real-time weather data.
 *
 * - autoCropRecommender - A function that provides an automated crop recommendation.
 * - AutoCropRecommenderInput - The input type for the function.
 * - AutoCropRecommenderOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { crops } from '@/lib/crop-data';

// Define input schema with latitude and longitude
const AutoCropRecommenderInputSchema = z.object({
  latitude: z.number().describe('The latitude of the user\'s location.'),
  longitude: z.number().describe('The longitude of the user\'s location.'),
});
export type AutoCropRecommenderInput = z.infer<typeof AutoCropRecommenderInputSchema>;


// Define a detailed output schema
export const AutoCropRecommenderOutputSchema = z.object({
  crop: z.object({
    name: z.string().describe("The name of the recommended crop."),
    image: z.string().describe("An ID for a placeholder image for the crop."),
    temperature: z.object({ min: z.number(), max: z.number() }),
    humidity: z.object({ min: z.number(), max: z.number() }),
    rainfall: z.object({ min: z.number(), max: z.number() }),
  }),
  reason: z.string().describe("A detailed explanation of why this crop was recommended based on the provided weather and soil data."),
  confidence: z.number().min(0).max(100).describe("A confidence score (0-100) for the recommendation."),
  inputs: z.object({
    temperature: z.number().describe("The temperature used for the prediction."),
    humidity: z.number().describe("The humidity used for the prediction."),
    rainfall: z.number().describe("The rainfall used for the prediction."),
    soilType: z.enum(['Loamy', 'Clayey', 'Sandy', 'Black Cotton', 'Alluvial']).describe("The soil type used for the prediction."),
  }),
});
export type AutoCropRecommenderOutput = z.infer<typeof AutoCropRecommenderOutputSchema>;


// The main exported function that will be called by the server action
export async function autoCropRecommender(input: AutoCropRecommenderInput): Promise<AutoCropRecommenderOutput> {
  return autoCropRecommenderFlow(input);
}


// Define the flow
const autoCropRecommenderFlow = ai.defineFlow(
  {
    name: 'autoCropRecommenderFlow',
    inputSchema: AutoCropRecommenderInputSchema,
    outputSchema: AutoCropRecommenderOutputSchema,
  },
  async (input) => {
    // 1. Fetch weather data
    const apiKey = process.env.OPENWEATHERMAP_API_KEY;
    if (!apiKey || apiKey === "YOUR_API_KEY_HERE") {
        throw new Error("OpenWeatherMap API key is not configured in .env file.");
    }

    const weatherRes = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${input.latitude}&lon=${input.longitude}&appid=${apiKey}&units=metric`
    );
    if (!weatherRes.ok) {
        throw new Error(`Failed to fetch weather data: ${weatherRes.statusText}`);
    }
    const weatherData = await weatherRes.json();
    
    const temperature = weatherData.main.temp;
    const humidity = weatherData.main.humidity;
    // OpenWeatherMap free tier doesn't provide reliable rainfall aggregates. We'll use a fallback and let the AI know.
    const rainfall = weatherData.rain?.['1h'] ? weatherData.rain?.['1h'] * 24 * 30 : 1000; // rough monthly estimate if available, else fallback
    
    // For this prototype, we'll use a default soil type.
    const soilType = "Loamy";

    const aIInputs = {
        temperature,
        humidity,
        rainfall,
        soilType,
        cropData: JSON.stringify(crops, null, 2)
    };

    // 2. Call the AI prompt with the fetched data
    const { output } = await recommendPrompt(aIInputs);
    
    return output!;
  }
);


// Define the AI prompt
const recommendPrompt = ai.definePrompt({
    name: 'autoCropRecommenderPrompt',
    input: {
        schema: z.object({
            temperature: z.number(),
            humidity: z.number(),
            rainfall: z.number(),
            soilType: z.string(),
            cropData: z.string(),
        })
    },
    output: { schema: AutoCropRecommenderOutputSchema },
    prompt: `You are an expert AI Agronomist. Your task is to recommend the best crop for a given set of conditions.

Here is the available data for all possible crops:
{{{cropData}}}

Here are the current conditions at the user's location:
- Temperature: {{{temperature}}}°C
- Humidity: {{{humidity}}}%
- Annual Rainfall (estimated): {{{rainfall}}}mm
- Soil Type: {{{soilType}}}

Your task:
1.  Analyze the provided conditions.
2.  Compare these conditions against the optimal ranges for each crop in the dataset.
3.  Select the single best crop that is most suitable.
4.  Calculate a confidence score from 0 to 100 based on how well the conditions match the crop's optimal requirements. A perfect match across all parameters should be ~95-98% confidence. If one or more parameters are slightly off, lower the score accordingly.
5.  Write a clear, concise reason for your recommendation, explaining how the conditions align with the chosen crop's needs.
6.  Return the result in the specified JSON format, including the chosen crop's data from the provided list, your generated reason, the confidence score, and the input values you used.
`,
});
