import { useQuery } from '@tanstack/react-query';
import { ingredientsService } from '@/services/ingredients.service';

export const INGREDIENTS_QUERY_KEY = ['ingredients'] as const;

// Busca os ingredientes com TanStack Query

export function useIngredients() {
  return useQuery({
    queryKey: INGREDIENTS_QUERY_KEY,
    queryFn: () => ingredientsService.getIngredients(),
  });
}
