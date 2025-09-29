'use server';
/**
 * @fileOverview An intelligent search agent for agricultural information.
 *
 * - agriBotIntelligentSearch - A function that handles complex agricultural queries.
 * - AgriBotIntelligentSearchInput - The input type for the function.
 * - AgriBotIntelligentSearchOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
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

export async function agriBotIntelligentSearch(input: AgriBotIntelligentSearchInput): Promise<AgriBotIntelligentSearchOutput> {
  return agriBotIntelligentSearchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'agriBotIntelligentSearchPrompt',
  input: {schema: AgriBotIntelligentSearchInputSchema},
  output: {schema: AgriBotIntelligentSearchOutputSchema},
  prompt: `You are an AI agricultural search engine for India. Your task is to interpret a user's query and provide both relevant search suggestions and, if possible, concrete search results about crops, crop varieties, and farming in specific Indian locations.

User Query: "{{query}}"

**Your Rules:**

1.  **Suggestions First:** ALWAYS generate 3-4 creative and helpful search suggestions based on the user's query, even if it's just one letter. These suggestions should anticipate what the user might be looking for. Examples:
    *   If query is "r", suggest "Types of rice in India", "Best regions for rubber cultivation", "Growing ragi crop".
    *   If query is "cotton in maharashtra", suggest "Cotton varieties for Maharashtra", "Pest control for cotton in Vidarbha", "Market price of cotton in Nagpur".

2.  **Determine Query Intent:** Analyze the query to understand if it's specific enough for results.
    *   **Generic/Short Query (e.g., "rice", "w", "farming"):** The query is for suggestions only. DO NOT generate \`results\`. The \`results\` array must be empty or omitted.
    *   **Specific Query (e.g., "basmati rice", "types of wheat", "sugarcane in Uttar Pradesh"):** The query is specific. Generate a list of \`results\` (crops, varieties, or a location summary) AND the \`suggestions\`.

3.  **Generate Results (for specific queries only):**
    *   **Crop Varieties:** If the user asks for "types of [crop]", return a list of 2-3 popular varieties of that crop in India. The \`type\` field for each should be 'variety'.
    *   **Location-Based:** If the user asks about a crop in a state/city, you can return a single result of \`type: 'location_summary'\`. The name should be "[Crop] in [Location]".
    *   **Direct Crop:** If the user names a specific crop, return one result for that crop with \`type: 'crop'\`.
    *   **Image Placeholders:** For \`imageUrl\`, use 'https://picsum.photos/seed/SEED/600/400' where SEED is a unique word related to the item (e.g., 'basmati'). For \`imageHint\`, provide a 1-2 word hint like "basmati rice".

**Example Scenario:**

*   User Query: "types of rice"
*   Your Output:
    *   \`suggestions\`: ["Best rice for southern India", "Basmati vs Sona Masuri rice", "Organic rice farming techniques"]
    *   \`results\`: [ { id: 'basmati-rice', name: 'Basmati Rice', type: 'variety', ... }, { id: 'sona-masuri', name: 'Sona Masuri', type: 'variety', ... } ]

Now, process the user's query according to these rules.`,
});

const agriBotIntelligentSearchFlow = ai.defineFlow(
  {
    name: 'agriBotIntelligentSearchFlow',
    inputSchema: AgriBotIntelligentSearchInputSchema,
    outputSchema: AgriBotIntelligentSearchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
