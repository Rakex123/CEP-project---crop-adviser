'use server';
/**
 * @fileOverview An AI flow to automatically recommend a crop based on user location and real-time weather data.
 *
 * - autoCropRecommender - A function that provides an automated crop recommendation.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { crops } from '@/lib/crop-data';
import type { AutoCropRecommenderInput, AutoCropRecommenderOutput } from './auto-crop-recommender-schemas';
import { AutoCropRecommenderInputSchema, AutoCropRecommenderOutputSchema } from './auto-crop-recommender-schemas';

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
    let temperature: number;
    let humidity: number;
    let rainfall: number;

    // 1. Fetch weather data
    const apiKey = process.env.OPENWEATHERMAP_API_KEY;
    if (!apiKey || apiKey === "YOUR_API_KEY_HERE") {
        console.warn("OpenWeatherMap API key not configured. Using mock weather data.");
        // Using mock data as a fallback
        temperature = 28; // Typical temperature for a moderate climate
        humidity = 75;    // Average humidity
        rainfall = 1200;  // Average annual rainfall in mm for many regions
    } else {
        const weatherRes = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${input.latitude}&lon=${input.longitude}&appid=${apiKey}&units=metric`
        );
        if (!weatherRes.ok) {
            throw new Error(`Failed to fetch weather data: ${weatherRes.statusText}`);
        }
        const weatherData = await weatherRes.json();
        
        temperature = weatherData.main.temp;
        humidity = weatherData.main.humidity;
        // OpenWeatherMap free tier doesn't provide reliable rainfall aggregates. We'll use a fallback and let the AI know.
        rainfall = (weatherData.rain?.['1h'] || 0) * 24 * 365; // rough annual estimate, default to 0 if not present
    }
    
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
    prompt: `You are an expert AI Agronomist for India. Your task is to recommend the best crop for a given set of conditions.

Here is the available data for all possible crops, including their ideal conditions and best growing regions in India:
{{{cropData}}}

Here are the current conditions at the user's location:
- Temperature: {{{temperature}}}°C
- Humidity: {{{humidity}}}%
- Annual Rainfall (estimated): {{{rainfall}}}mm
- Soil Type: {{{soilType}}}

Your task:
1.  Analyze the provided conditions.
2.  Compare these conditions against the optimal ranges for each crop in the dataset. Also consider the crop's suitability for different soil types.
3.  Select the single best crop that is most suitable. The decision should be a balance of all factors.
4.  Calculate a confidence score from 0 to 100. This score should reflect how well the current conditions match the crop's ideal requirements. A perfect match across all parameters should be ~95-98% confidence. If one or more parameters are slightly off, lower the score accordingly. If a key parameter like rainfall is far off, the confidence should be significantly lower.
5.  Write a clear, concise reason for your recommendation (2-3 sentences). Explain how the conditions (temperature, humidity, rainfall, and soil) align with the chosen crop's needs. Mentioning the suitability for the soil type is important.
6.  Return the result in the specified JSON format, including the chosen crop's data from the provided list, your generated reason, the confidence score, and the input values you used.
`,
});
