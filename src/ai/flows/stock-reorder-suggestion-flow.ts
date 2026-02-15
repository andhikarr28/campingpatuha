'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting optimal reorder quantities for products.
 *
 * - suggestReorderQuantity - A function that handles the reorder quantity suggestion process.
 * - ReorderSuggestionInput - The input type for the suggestReorderQuantity function.
 * - ReorderSuggestionOutput - The return type for the suggestReorderQuantity function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ReorderSuggestionInputSchema = z.object({
  productId: z.string().describe('The unique identifier of the product.'),
  productName: z.string().describe('The name of the product.'),
  currentStock: z.number().int().min(0).describe('The current stock level of the product.'),
  minimumStock: z.number().int().min(0).describe('The minimum stock level desired for the product.'),
  historicalSales: z.array(z.number().int().min(0)).describe('An array of historical sales quantities, where each number represents sales for a specific period (e.g., monthly sales).'),
});
export type ReorderSuggestionInput = z.infer<typeof ReorderSuggestionInputSchema>;

const ReorderSuggestionOutputSchema = z.object({
  productId: z.string().describe('The unique identifier of the product.'),
  suggestedReorderQuantity: z.number().int().min(0).describe('The AI-suggested optimal reorder quantity for the product.'),
  reasoning: z.string().describe('The reasoning behind the suggested reorder quantity.'),
});
export type ReorderSuggestionOutput = z.infer<typeof ReorderSuggestionOutputSchema>;

const reorderSuggestionPrompt = ai.definePrompt({
  name: 'reorderSuggestionPrompt',
  input: { schema: ReorderSuggestionInputSchema },
  output: { schema: ReorderSuggestionOutputSchema },
  prompt: `You are an expert inventory manager for a camping gear store called Camping Patuha. Your goal is to suggest optimal reorder quantities for products to avoid stockouts or overstocking, based on the provided data.

Consider the following information for product "{{{productName}}}" (ID: {{{productId}}}):
- Current Stock: {{{currentStock}}} units
- Minimum Stock Level: {{{minimumStock}}} units
- Historical Sales Data: [{{{historicalSales}}}] units (each number represents sales for a specific period, e.g., monthly sales).

Analyze the historical sales data to understand past demand patterns and forecast future needs. Consider seasonal trends if applicable.
Compare the current stock with the minimum stock level and projected demand.
Suggest an optimal reorder quantity to ensure sufficient stock for future demand, taking into account the historical sales and the need to maintain stock above the minimum level.
Provide a brief reasoning for your suggestion.

Return the response in the specified JSON format.`,
});

const stockReorderSuggestionFlow = ai.defineFlow(
  {
    name: 'stockReorderSuggestionFlow',
    inputSchema: ReorderSuggestionInputSchema,
    outputSchema: ReorderSuggestionOutputSchema,
  },
  async (input) => {
    const { output } = await reorderSuggestionPrompt(input);
    if (!output) {
      throw new Error('Failed to get a reorder suggestion from the AI.');
    }
    return output;
  }
);

export async function suggestReorderQuantity(input: ReorderSuggestionInput): Promise<ReorderSuggestionOutput> {
  return stockReorderSuggestionFlow(input);
}
