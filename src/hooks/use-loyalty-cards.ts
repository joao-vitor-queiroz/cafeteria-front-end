import { useQuery } from '@tanstack/react-query';
import { loyaltyService } from '@/services/loyalty.service';

export const LOYALTY_QUERY_KEY = ['loyalty-cards'] as const;


// Busca os cartões fidelidade com TanStack Query

export function useLoyaltyCards() {
  return useQuery({
    queryKey: LOYALTY_QUERY_KEY,
    queryFn: () => loyaltyService.getCards(),
  });
}
