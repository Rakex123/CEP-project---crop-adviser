import {z} from 'genkit';

// Input schema remains the same
export const AutoCropRecommenderInputSchema = z.object({
  latitude: z.number().describe("The latitude of the user's location."),
  longitude: z.number().describe("The longitude of the user's location."),
});
export type AutoCropRecommenderInput = z.infer<typeof AutoCropRecommenderInputSchema>;

// Define the schema for a single crop recommendation
const CropRecommendationSchema = z.object({
  crop: z.object({
    id: z.string(),
    name: z.string().describe("The name of the recommended crop."),
    image: z.string().describe("An ID for a placeholder image for the crop."),
    temperature: z.object({ min: z.number(), max: z.number() }),
    humidity: z.object({ min: z.number(), max: z.number() }),
    rainfall: z.object({ min: z.number(), max: z.number() }),
    soil: z.array(z.string()),
    season: z.string(),
    duration: z.string(),
    yield: z.string(),
  }),
  reasoning: z.string().describe("A detailed, well-researched explanation of why this crop is suitable. It should cover temperature, humidity, rainfall, soil, and regional suitability."),
  cultivation_details: z.string().describe("Bulleted list of key cultivation practices (e.g., planting time, irrigation, harvesting)."),
  pest_management: z.string().describe("Bulleted list of common pests/diseases and recommended treatments/pesticides."),
  confidence: z.number().min(0).max(100).describe("A confidence score (0-100) for the recommendation."),
});

// Define the final output schema which includes a list of recommendations and the input data
export const AutoCropRecommenderOutputSchema = z.object({
  recommendations: z.array(CropRecommendationSchema).describe("A list of the top 3 crop recommendations, ordered from best to worst."),
  inputs: z.object({
    temperature: z.number().describe("The temperature used for the prediction."),
    humidity: z.number().describe("The humidity used for the prediction."),
    rainfall: z.number().describe("The estimated annual rainfall used for the prediction."),
    soilType: z.enum(['Loamy', 'Clayey', 'Sandy', 'Black Cotton', 'Alluvial']).describe("The soil type used for the prediction."),
  }),
});
export type AutoCropRecommenderOutput = z.infer<typeof AutoCropRecommenderOutputSchema>;
