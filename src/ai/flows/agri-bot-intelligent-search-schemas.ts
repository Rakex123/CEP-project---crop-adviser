import {z} from 'genkit';

// Schemas for Intelligent Search
export const AgriBotIntelligentSearchInputSchema = z.object({
  query: z.string().describe('The user\'s search query. This can be a crop name, a question about crop varieties, or a query about farming in a specific location (e.g., "rice in Maharashtra").'),
});
export type AgriBotIntelligentSearchInput = z.infer<typeof AgriBotIntelligentSearchInputSchema>;

const SuggestionSchema = z.object({
  title: z.string().describe('A short, catchy title for the search suggestion.'),
  query: z.string().describe('The full search query that will be executed if the user clicks this suggestion.'),
});

const SearchResultItemSchema = z.object({
  id: z.string().describe('A unique slug-like ID for the item (e.g., "basmati-rice").'),
  name: z.string().describe('The name of the crop or variety.'),
  type: z.enum(['crop', 'variety', 'location_summary']).describe('The type of the search result item.'),
  short_description: z.string().describe('A brief, one-sentence description of the item.'),
  imageUrl: z.string().url().describe('A placeholder image URL for the item.'),
  imageHint: z.string().describe('One or two keywords for a real image search query.'),
  details: z.object({
    soil: z.string().describe('Required soil types.'),
    climate: z.string().describe('Suitable climate conditions.'),
    rainfall: z.string().describe('Required rainfall or water needs.'),
  }),
});

export const AgriBotIntelligentSearchOutputSchema = z.object({
  suggestions: z.array(SuggestionSchema).describe('A list of 3-4 helpful search suggestions based on the user\'s partial query. These should be creative and anticipate user needs.'),
  results: z.array(SearchResultItemSchema).optional().describe('An array of search results. This should only be populated when the query is specific enough to yield concrete results.'),
});
export type AgriBotIntelligentSearchOutput = z.infer<typeof AgriBotIntelligentSearchOutputSchema>;


// Schemas for Item Details
export const AgriBotItemDetailsInputSchema = z.object({
  itemName: z.string().describe('The name of the crop, variety, pesticide, or location-specific topic.'),
  itemType: z.enum(['crop', 'pesticide']).describe('The general category of the item.'),
  itemDescription: z.string().describe('A brief description or context for the item. This can specify if it is a variety or a location-based query.'),
});
export type AgriBotItemDetailsInput = z.infer<typeof AgriBotItemDetailsInputSchema>;

export const AgriBotItemDetailsOutputSchema = z.object({
    overview: z.string().describe("A detailed and engaging overview of the item. For a crop/variety, describe its significance, appearance, and key characteristics. For a location-specific query, describe the agricultural landscape of that area regarding the crop. For a pesticide, explain what it is and its general purpose."),
    cultivation_details: z.string().describe("For crops/varieties, provide comprehensive cultivation practices (soil, planting, irrigation, harvesting). For location-specific queries, detail the common practices for that crop in that Indian state/city. For pesticides, describe best practices for application, timing, and integration into a pest management plan."),
    pest_and_disease_management: z.string().describe("For crops/varieties/locations, detail common pests and diseases and recommended management strategies (both chemical and organic). For pesticides, list specific pests/diseases it targets and its mode of action."),
    market_information: z.string().describe("Provide information on the economic importance, major markets, and price trends. For crops/varieties/locations, mention the main producing states/cities in India and its economic impact there. For pesticides, mention its market presence and common brand names."),
});
export type AgriBotItemDetailsOutput = z.infer<typeof AgriBotItemDetailsOutputSchema>;
