import {z} from 'genkit';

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
