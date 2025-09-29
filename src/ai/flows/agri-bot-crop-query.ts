// src/ai/flows/agri-bot-crop-query.ts
'use server';

/**
 * @fileOverview AgriBot AI agent for answering crop-related questions.
 *
 * - agriBotCropQuery - A function that handles crop-related queries.
 * - AgriBotCropQueryInput - The input type for the agriBotCropQuery function.
 * - AgriBotCropQueryOutput - The return type for the agriBotCropQuery function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AgriBotCropQueryInputSchema = z.object({
  query: z.string().describe('The crop-related question from the user.'),
});
export type AgriBotCropQueryInput = z.infer<typeof AgriBotCropQueryInputSchema>;

const AgriBotCropQueryOutputSchema = z.object({
  answer: z.string().describe('The answer to the crop-related question.'),
});
export type AgriBotCropQueryOutput = z.infer<typeof AgriBotCropQueryOutputSchema>;

export async function agriBotCropQuery(input: AgriBotCropQueryInput): Promise<AgriBotCropQueryOutput> {
  return agriBotCropQueryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'agriBotCropQueryPrompt',
  input: {schema: AgriBotCropQueryInputSchema},
  output: {schema: AgriBotCropQueryOutputSchema},
  prompt: `You are AgriBot, a friendly and helpful AI assistant for farmers and agriculture enthusiasts.

You will answer questions about crops in a simple and easy-to-understand tone.

Question: {{{query}}}`,
});

const agriBotCropQueryFlow = ai.defineFlow(
  {
    name: 'agriBotCropQueryFlow',
    inputSchema: AgriBotCropQueryInputSchema,
    outputSchema: AgriBotCropQueryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
