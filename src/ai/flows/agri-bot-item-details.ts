'use server';

/**
 * @fileOverview Generates detailed information for a specific crop or pesticide.
 *
 * - agriBotItemDetails - A function that provides a detailed breakdown of an agricultural item.
 */

import {ai} from '@/ai/genkit';
import {
  AgriBotItemDetailsInputSchema,
  AgriBotItemDetailsOutputSchema,
  type AgriBotItemDetailsInput,
  type AgriBotItemDetailsOutput,
} from './agri-bot-intelligent-search-schemas';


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
- **Overview is Key:** The 'overview' section is the most important. It must be a simple, clear, and engaging summary (2-3 paragraphs) that is easy for anyone to understand. It should cover the item's significance and key characteristics.
- If the context mentions a **variety**, focus on what makes that variety unique compared to others in the overview.
- If the context mentions a **location** (state/city), tailor all information specifically to that region in India (e.g., "Cultivation in Maharashtra", "Pests common in Punjab").
- Be thorough but concise in the other sections. Use bullet points for easy readability.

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
