import { useQuery } from '@tanstack/react-query';
import { clientService } from '@/services/client.service';

export const CLIENTS_QUERY_KEY = ['clients'] as const;

export function useClients() {
  return useQuery({
    queryKey: CLIENTS_QUERY_KEY,
    queryFn: clientService.getClients,
  });
}
