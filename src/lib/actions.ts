'use server';

import { suggestReorderQuantity } from '@/ai/flows/stock-reorder-suggestion-flow';
import type { Product } from './types';
import { ReorderSuggestionOutput } from '@/ai/flows/stock-reorder-suggestion-flow';

export async function getReorderSuggestion(
  product: Product
): Promise<ReorderSuggestionOutput> {
  try {
    const suggestion = await suggestReorderQuantity({
      productId: product.id,
      productName: product.name,
      currentStock: product.stock,
      minimumStock: product.minimumStock,
      historicalSales: product.historicalSales,
    });
    return suggestion;
  } catch (error) {
    console.error('Error getting reorder suggestion:', error);
    throw new Error('Failed to get suggestion from AI.');
  }
}
