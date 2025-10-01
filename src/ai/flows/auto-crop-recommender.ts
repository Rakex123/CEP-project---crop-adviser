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
            // Fallback to mock data if API call fails
            console.warn(`Failed to fetch weather data: ${weatherRes.statusText}. Using mock data.`);
            temperature = 28;
            humidity = 75;
            rainfall = 1200;
        } else {
            const weatherData = await weatherRes.json();
            temperature = weatherData.main.temp;
            humidity = weatherData.main.humidity;
            // OpenWeatherMap free tier doesn't provide reliable rainfall aggregates. We'll use a fallback and let the AI know.
            rainfall = (weatherData.rain?.['1h'] || 0) * 24 * 365; // rough annual estimate, default to 0 if not present
        }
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
    
    if (!output) {
      throw new Error("AI failed to generate a recommendation.");
    }
    
    // Ensure the output includes the inputs used for the recommendation
    const finalOutput: AutoCropRecommenderOutput = {
      ...output,
      inputs: {
        temperature,
        humidity,
        rainfall,
        soilType,
      },
    };
    
    return finalOutput;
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
    prompt: `You are an expert AI Agronomist for India. Your task is to recommend the top 3 best crops for a given set of conditions.

Here is the available data for all possible crops, including their ideal conditions and best growing regions in India:
{{{cropData}}}

Here are the current conditions at the user's location:
- Temperature: {{{temperature}}}°C
- Humidity: {{{humidity}}}%
- Annual Rainfall (estimated): {{{rainfall}}}mm
- Soil Type: {{{soilType}}}

Your task:
1.  **Analyze and Select:** Analyze the conditions and select the top 3 most suitable crops from the dataset. The decision should be a balance of all factors.
2.  **Order Recommendations:** Order the list of 3 recommendations from most suitable to least suitable.
3.  **Calculate Confidence:** For each of the 3 crops, calculate a confidence score from 0 to 100. This score should reflect how well the current conditions match the crop's ideal requirements. A perfect match should be ~95-98%. A near miss on one parameter might be 80-90%. A significant mismatch on a key parameter like rainfall should result in a much lower score (e.g., < 60%).
4.  **Generate Detailed Explanations:** For each crop, provide the following detailed information using markdown for formatting (like bullet points):
    *   **reasoning:** A detailed, well-researched paragraph explaining *why* this crop is a good match. It must analyze how the crop's needs align with the given temperature, humidity, rainfall, and soil type. Mention regional suitability if possible.
    *   **cultivation_details:** A bulleted list of 3-4 key cultivation practices (e.g., planting time, irrigation methods, harvesting notes).
    *   **pest_management:** A bulleted list of 2-3 common pests/diseases for this crop and their recommended treatments (can be chemical or organic).
5.  **Return the Result:** Return a single JSON object containing the 'inputs' you used and the 'recommendations' array you generated, following the specified output schema precisely.
`,
});
