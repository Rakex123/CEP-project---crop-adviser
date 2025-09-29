'use server';
/**
 * @fileOverview An intelligent search agent for agricultural information.
 *
 * - agriBotIntelligentSearch - A function that handles complex agricultural queries.
 */

import {ai} from '@/ai/genkit';
import {
  AgriBotIntelligentSearchInputSchema,
  AgriBotIntelligentSearchOutputSchema,
  type AgriBotIntelligentSearchInput,
  type AgriBotIntelligentSearchOutput,
} from './agri-bot-intelligent-search-schemas';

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
    *   **Generic/Short Query (e.g., "rice", "w", "farming", "india"):** The query is for suggestions only. DO NOT generate 'results'. The 'results' array must be empty or omitted. These are single-word, broad topics.
    *   **Specific Query (e.g., "basmati rice", "types of wheat", "sugarcane in Uttar Pradesh", "types of rice in India"):** The query is specific. It contains multiple words, asks for "types of", or includes a location. Generate a list of 'results' (crops, varieties, or a location summary) AND the 'suggestions'. **If the user asks for "types of [crop]", it is ALWAYS a specific query.**

3.  **Generate Abundant Results (for specific queries only):**
    *   **Goal:** Return a generous list of 2-5 relevant items. More is better.
    *   **Crop Varieties:** If the user asks for "types of [crop]" or "[crop] varieties", return a list of popular varieties of that crop in India. The \`type\` field for each should be 'variety'.
    *   **Location-Based:** If the user asks about a crop in a state/city (e.g., "cotton in Maharashtra"), you can return a single result of \`type: 'location_summary'\`. The name should be "[Crop] in [Location]". You can also include specific varieties suitable for that location.
    *   **Direct Crop:** If the user names a specific crop variety (e.g., "Basmati Rice"), return one result for that crop with \`type: 'variety'\`, and also list 2-3 other popular related varieties.
    *   **Image Placeholders:** For \`imageUrl\`, use 'https://picsum.photos/seed/SEED/600/400' where SEED is a unique word related to the item (e.g., 'basmati'). For \`imageHint\`, provide a 1-2 word hint like "basmati rice".

**Example Scenario 1:**
*   User Query: "rice"
*   Your Output:
    *   \`suggestions\`: ["Types of rice in India", "Best regions for rice cultivation", "Organic rice farming"]
    *   \`results\`: []  (Because "rice" is a generic query)

**Example Scenario 2:**
*   User Query: "types of rice in India"
*   Your Output:
    *   \`suggestions\`: ["Best rice for southern India", "Basmati vs Sona Masuri rice", "Organic rice farming techniques"]
    *   \`results\`: [ { id: 'basmati-rice', name: 'Basmati Rice', type: 'variety', ... }, { id: 'sona-masuri', name: 'Sona Masuri', type: 'variety', ... }, { id: 'ponni-rice', name: 'Ponni Rice', type: 'variety', ... } ]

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
