import { ApiResponse } from '@/types';
import { Ingredient } from '@/types/ingredient';

// Serviço de Ingredientes.

export const ingredientsService = {
  async getIngredients(): Promise<Ingredient[]> {
    const response = await fetch('/api/ingredientes', { cache: 'no-store' });

    if (!response.ok) {
      throw new Error('Falha ao carregar os ingredientes.');
    }

    const result: ApiResponse<Ingredient[]> = await response.json();
    return result.data ?? [];
  },
};
