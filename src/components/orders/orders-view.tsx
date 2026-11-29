'use client';

import React, { useState, useMemo } from 'react';
import { Pedido, StatusPedido } from '@/types/order';
import { useOrders, useUpdateOrderStatus } from '@/hooks/use-orders';
import { OrderCard } from './order-card';
import { NewOrderModal } from './new-order-modal';
import { EditOrderModal } from './edit-order-modal';
import { DeleteOrderModal } from './delete-order-modal';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export function OrdersView() {
  const { data: pedidos = [], isLoading, isError, refetch } = useOrders();
  const updateStatusMutation = useUpdateOrderStatus();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingOrder, setEditingOrder] = useState<Pedido | null>(null);
  const [deletingOrder, setDeletingOrder] = useState<Pedido | null>(null);

  // Métrica calculada do Total de Pedidos Reais do Back4App
  const metricas = useMemo(() => {
    const totalPedidos = pedidos.length;
    const pendentes = pedidos.filter((p) => p.status === 'pendente').length;
    return { totalPedidos, pendentes };
  }, [pedidos]);

  // Atualização de status do pedido diretamente no Back4App
  function handleUpdateStatus(idPedido: string, novoStatus: StatusPedido) {
    updateStatusMutation.mutate({ idPedido, status: novoStatus });
  }

  return (
    <div className="space-y-8">
      {/* ── Topo: Card de Total de Pedidos na cor #1E2782 & Ação de Novo Pedido ── */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Card Único Total de Pedidos (#1E2782) */}
        <div className="rounded-2xl shadow-xs bg-[#1E2782] border-2 border-[#1E2782] text-[#FBF5EA] p-4 min-w-[220px]">
          <span className="block text-xs font-medium text-[#FBF5EA]/80">Total de Pedidos</span>
          <span className="font-serif text-3xl font-bold text-[#FBF5EA] mt-0.5 block">
            {isLoading ? '...' : metricas.totalPedidos}
          </span>
          <span className="block text-[11px] text-[#D7B079] mt-0.5 font-medium">
            {isLoading ? 'Carregando...' : `${metricas.pendentes} pendente(s)`}
          </span>
        </div>

        {/* Botão Único de Ação: Criar Novo Pedido */}
        <div>
          <Button
            variant="primary"
            size="lg"
            onClick={() => setIsModalOpen(true)}
            className="shadow-md text-sm px-6 py-3 cursor-pointer"
          >
            + Novo Pedido
          </Button>
        </div>
      </div>

      {/* ── Seção de Exibição dos Pedidos (N:N com Produtos) ── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-bold text-[#1E2782]">
            Pedidos em Andamento ({pedidos.length})
          </h2>
          <Badge variant="petroleo">Back4App Live</Badge>
        </div>

        {isLoading ? (
          <div className="rounded-2xl border-2 border-[#D7B079] bg-[#FBF5EA] p-12 text-center">
            <div className="inline-block h-6 w-6 animate-spin rounded-full border-2 border-[#1E5B82] border-t-transparent" />
            <p className="font-serif text-sm font-bold text-[#1E2782] mt-3">
              Carregando pedidos do Back4App...
            </p>
          </div>
        ) : isError ? (
          <div className="rounded-2xl border-2 border-[#823B1E] bg-[#823B1E]/10 p-8 text-center space-y-3">
            <p className="font-serif text-sm font-bold text-[#823B1E]">
              Não foi possível carregar os pedidos do banco de dados.
            </p>
            <Button variant="secondary" size="sm" onClick={() => refetch()}>
              Tentar Novamente
            </Button>
          </div>
        ) : pedidos.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-[#D7B079] bg-[#FBF5EA] p-12 text-center">
            <p className="font-serif text-base font-bold text-[#82591E]">
              Nenhum pedido registrado no Back4App
            </p>
            <p className="text-xs text-[#6B5A45] mt-1">
              Clique em &quot;+ Novo Pedido&quot; para registrar o primeiro pedido no sistema.
            </p>
            <div className="mt-4">
              <Button
                variant="primary"
                size="sm"
                onClick={() => setIsModalOpen(true)}
              >
                + Novo Pedido
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {pedidos.map((pedido) => (
              <OrderCard
                key={pedido.idPedido}
                pedido={pedido}
                onUpdateStatus={handleUpdateStatus}
                onEdit={(p) => setEditingOrder(p)}
                onDelete={(p) => setDeletingOrder(p)}
              />
            ))}
          </div>
        )}
      </div>

      {/* ── Modal de Criação de Novo Pedido Conectado ao Back4App ── */}
      <NewOrderModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* ── Modal de Edição Completa do Pedido (N:N Produtos, Cliente, Pagamento) ── */}
      <EditOrderModal
        isOpen={!!editingOrder}
        pedido={editingOrder}
        onClose={() => setEditingOrder(null)}
      />

      {/* ── Modal de Exclusão Física do Pedido no Back4App ── */}
      <DeleteOrderModal
        isOpen={!!deletingOrder}
        pedido={deletingOrder}
        onClose={() => setDeletingOrder(null)}
      />
    </div>
  );
}
