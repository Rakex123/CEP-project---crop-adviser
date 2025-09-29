'use server';

/**
 * @fileOverview Generates detailed information for a specific crop or pesticide.
 *
 * - agriBotItemDetails - A function that provides a detailed breakdown of an agricultural item.
 * - AgriBotItemDetailsInput - The input type for the agriBotItemDetails function.
 * - AgriBotItemDetailsOutput - The return type for the agriBotItemDetails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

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


export async function agriBotItemDetails(input: AgriBotItemDetailsInput): Promise<AgriBotItemDetailsOutput> {
  return agriBotItemDetailsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'agriBotItemDetailsPrompt',
  input: {schema: AgriBotItemDetailsInputSchema},
  output: {schema: AgriBotItemDetailsOutputSchema},
  prompt: `You are an agricultural expert creating a detailed knowledge base entry for an Indian audience.
You will be given an item name, its general type, and a descriptive context.
Your task is to generate a comprehensive, well-structured, and engaging report on this item, following the specified output schema.
Make the tone informative and accessible for farmers and agricultural students. Use markdown for formatting (headings, lists).

**Item Name:** {{{itemName}}}
**Item Type:** {{{itemType}}}
**Context:** {{{itemDescription}}}

**Instructions:**
- If the context mentions a **variety**, focus on what makes that variety unique compared to others.
- If the context mentions a **location** (state/city), tailor all information specifically to that region in India (e.g., "Cultivation in Maharashtra", "Pests common in Punjab").
- Be thorough and detailed in each section.

Generate the detailed content now.`,
});

const agriBotItemDetailsFlow = ai.defineFlow(
  {
    name: 'agriBotItemDetailsFlow',
    inputSchema: AgriBotItemDetailsInputSchema,
    outputSchema: AgriBotItemDetailsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
