import { ApiResponse } from '@/types';
import { Pedido, StatusPedido, ItemDoPedido, FormaPagamento } from '@/types/order';

export interface CreateOrderPayload {
  clienteNome: string;
  formaPagamento: FormaPagamento;
  itens: ItemDoPedido[];
  observacoesGerais?: string;
}

export interface UpdateOrderPayload {
  idPedido: string;
  clienteNome: string;
  formaPagamento: FormaPagamento;
  itens: ItemDoPedido[];
  observacoesGerais?: string;
}

/**
 * Camada de serviço de Pedidos no cliente.
 * Consome o endpoint interno /api/pedidos do Next.js (BFF).
 * Arquitetura segura: O browser nunca se conecta diretamente ao Back4App.
 */
export const ordersService = {
  async getOrders(): Promise<Pedido[]> {
    const response = await fetch('/api/pedidos', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error('Falha ao carregar os pedidos do Back4App.');
    }

    const result: ApiResponse<Pedido[]> = await response.json();
    return result.data ?? [];
  },

  async createOrder(payload: CreateOrderPayload): Promise<Pedido> {
    const response = await fetch('/api/pedidos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Falha ao registrar o pedido.');
    }

    const result: ApiResponse<Pedido> = await response.json();
    return result.data;
  },

  async updateOrderStatus(idPedido: string, status: StatusPedido): Promise<void> {
    const response = await fetch('/api/pedidos', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ idPedido, status }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Falha ao atualizar o status do pedido.');
    }
  },

  async updateOrder(payload: UpdateOrderPayload): Promise<void> {
    const response = await fetch('/api/pedidos', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Falha ao atualizar o pedido.');
    }
  },

  async deleteOrder(idPedido: string): Promise<void> {
    const response = await fetch(`/api/pedidos?id=${encodeURIComponent(idPedido)}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Falha ao excluir o pedido no Back4App.');
    }
  },
};
