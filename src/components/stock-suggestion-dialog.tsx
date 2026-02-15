'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Loader2, Wand2, Lightbulb, ServerCrash } from 'lucide-react';
import type { Product } from '@/lib/types';
import type { ReorderSuggestionOutput } from '@/ai/flows/stock-reorder-suggestion-flow';
import { getReorderSuggestion } from '@/lib/actions';
import { Badge } from './ui/badge';

interface StockSuggestionDialogProps {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function StockSuggestionDialog({
  product,
  open,
  onOpenChange,
}: StockSuggestionDialogProps) {
  const [suggestion, setSuggestion] = useState<ReorderSuggestionOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open && product) {
      setLoading(true);
      setError(null);
      setSuggestion(null);

      const fetchSuggestion = async () => {
        try {
          const result = await getReorderSuggestion(product);
          setSuggestion(result);
        } catch (e) {
          setError('Could not generate a suggestion. Please try again later.');
        } finally {
          setLoading(false);
        }
      };

      fetchSuggestion();
    }
  }, [open, product]);

  const handleClose = () => {
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Wand2 className="h-5 w-5 text-primary" />
            AI Reorder Suggestion
          </DialogTitle>
          <DialogDescription>
            For product: <span className="font-semibold text-foreground">{product?.name}</span>
          </DialogDescription>
        </DialogHeader>

        <div className="py-6">
          {loading && (
            <div className="flex flex-col items-center justify-center gap-4 text-muted-foreground">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
              <p>Analyzing historical data...</p>
            </div>
          )}
          {error && (
            <div className="flex flex-col items-center justify-center gap-4 text-destructive">
                <ServerCrash className="h-10 w-10" />
                <p className="text-center">{error}</p>
            </div>
          )}
          {suggestion && (
            <div className="space-y-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Suggested Quantity to Reorder</p>
                <p className="text-6xl font-bold text-primary">{suggestion.suggestedReorderQuantity}</p>
              </div>
              <div className="rounded-lg border bg-card p-4">
                <h4 className="flex items-center gap-2 font-semibold mb-2">
                    <Lightbulb className="h-4 w-4 text-yellow-500" />
                    Reasoning
                </h4>
                <p className="text-sm text-muted-foreground">{suggestion.reasoning}</p>
              </div>
               <div className="flex flex-wrap gap-2 text-sm">
                <Badge variant="secondary">Current Stock: {product?.stock}</Badge>
                <Badge variant="secondary">Min Stock: {product?.minimumStock}</Badge>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button type="button" variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button type="button" disabled={!suggestion}>
            Add to Purchase Order
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
