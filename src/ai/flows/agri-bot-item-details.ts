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
  itemName: z.string().describe('The name of the crop or pesticide.'),
  itemType: z.enum(['crop', 'pesticide']).describe('The type of the item.'),
  itemDescription: z.string().describe('A brief description of the item.'),
});
export type AgriBotItemDetailsInput = z.infer<typeof AgriBotItemDetailsInputSchema>;

export const AgriBotItemDetailsOutputSchema = z.object({
    overview: z.string().describe("A detailed and engaging overview of the item, expanding on the user's initial description. Write this in a narrative, encyclopedic style."),
    cultivation_details: z.string().describe("For crops, provide comprehensive cultivation practices including soil preparation, planting, irrigation, and harvesting. For pesticides, describe the best practices for application, timing, and integration into a pest management plan."),
    pest_and_disease_management: z.string().describe("For crops, detail common pests and diseases that affect it and recommended management strategies (both chemical and organic). For pesticides, list specific pests/diseases it targets and its mode of action."),
    market_information: z.string().describe("Provide information on the economic importance, major markets, and price trends for the item. For crops, mention the main producing states in India. For pesticides, mention its market presence and common brand names if applicable."),
});
export type AgriBotItemDetailsOutput = z.infer<typeof AgriBotItemDetailsOutputSchema>;


export async function agriBotItemDetails(input: AgriBotItemDetailsInput): Promise<AgriBotItemDetailsOutput> {
  return agriBotItemDetailsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'agriBotItemDetailsPrompt',
  input: {schema: AgriBotItemDetailsInputSchema},
  output: {schema: AgriBotItemDetailsOutputSchema},
  prompt: `You are an agricultural expert creating a detailed knowledge base entry.
You will be given the name, type, and a short description of an item.
Your task is to generate a comprehensive, well-structured, and engaging report on this item, following the specified output schema.
Make the tone informative and accessible for farmers and agricultural students. Use markdown for formatting, including headings and bullet points.

Item Name: {{{itemName}}}
Item Type: {{{itemType}}}
Item Description: {{{itemDescription}}}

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
