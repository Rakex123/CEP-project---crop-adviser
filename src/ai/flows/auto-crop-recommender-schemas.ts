
import {z} from 'genkit';

// Define input schema with latitude and longitude
export const AutoCropRecommenderInputSchema = z.object({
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
    rainfall: z.number().describe("The estimated annual rainfall used for the prediction."),
    soilType: z.enum(['Loamy', 'Clayey', 'Sandy', 'Black Cotton', 'Alluvial']).describe("The soil type used for the prediction."),
  }),
});
export type AutoCropRecommenderOutput = z.infer<typeof AutoCropRecommenderOutputSchema>;
