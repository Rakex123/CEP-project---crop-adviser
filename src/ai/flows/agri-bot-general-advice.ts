'use server';
/**
 * @fileOverview AgriBot provides general advice related to crop cultivation based on user's local weather patterns and soil type.
 *
 * - agriBotGeneralAdvice - A function that provides general advice for crop cultivation.
 * - AgriBotGeneralAdviceInput - The input type for the agriBotGeneralAdvice function.
 * - AgriBotGeneralAdviceOutput - The return type for the agriBotGeneralAdvice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AgriBotGeneralAdviceInputSchema = z.object({
  weatherPatterns: z
    .string()
    .describe('The local weather patterns, including temperature, rainfall, and humidity.'),
  soilType: z.string().describe('The type of soil available.'),
  query: z.string().describe('The user query for general advice.'),
});
export type AgriBotGeneralAdviceInput = z.infer<typeof AgriBotGeneralAdviceInputSchema>;

const AgriBotGeneralAdviceOutputSchema = z.object({
  advice: z.string().describe('The advice provided by AgriBot.'),
});
export type AgriBotGeneralAdviceOutput = z.infer<typeof AgriBotGeneralAdviceOutputSchema>;

export async function agriBotGeneralAdvice(input: AgriBotGeneralAdviceInput): Promise<AgriBotGeneralAdviceOutput> {
  return agriBotGeneralAdviceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'agriBotGeneralAdvicePrompt',
  input: {schema: AgriBotGeneralAdviceInputSchema},
  output: {schema: AgriBotGeneralAdviceOutputSchema},
  prompt: `You are AgriBot, an AI assistant providing general advice related to crop cultivation.

  Based on the user's local weather patterns and soil type, provide personalized guidance to improve their farming decisions.

  Weather Patterns: {{{weatherPatterns}}}
  Soil Type: {{{soilType}}}

  User Query: {{{query}}}

  Advice:`,
});

const agriBotGeneralAdviceFlow = ai.defineFlow(
  {
    name: 'agriBotGeneralAdviceFlow',
    inputSchema: AgriBotGeneralAdviceInputSchema,
    outputSchema: AgriBotGeneralAdviceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
