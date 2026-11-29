import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  ordersService,
  CreateOrderPayload,
  UpdateOrderPayload,
} from '@/services/orders.service';
import { StatusPedido } from '@/types/order';

export const ORDERS_QUERY_KEY = ['pedidos'] as const;

/**
 * Hook customizado para consulta de pedidos via TanStack Query.
 */
export function useOrders() {
  return useQuery({
    queryKey: ORDERS_QUERY_KEY,
    queryFn: () => ordersService.getOrders(),
  });
}

/**
 * Hook customizado para criação de pedido com revalidação automática do cache.
 */
export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateOrderPayload) => ordersService.createOrder(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ORDERS_QUERY_KEY });
    },
  });
}

/**
 * Hook customizado para atualização de status de pedido no Back4App.
 */
export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ idPedido, status }: { idPedido: string; status: StatusPedido }) =>
      ordersService.updateOrderStatus(idPedido, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ORDERS_QUERY_KEY });
    },
  });
}

/**
 * Hook customizado para edição completa dos dados e produtos do pedido no Back4App.
 */
export function useUpdateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateOrderPayload) => ordersService.updateOrder(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ORDERS_QUERY_KEY });
    },
  });
}

/**
 * Hook customizado para exclusão física definitiva de um pedido no Back4App.
 */
export function useDeleteOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (idPedido: string) => ordersService.deleteOrder(idPedido),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ORDERS_QUERY_KEY });
    },
  });
}
