'use client';

import React, { useState, useMemo } from 'react';
import { Pedido, StatusPedido } from '@/types/order';
import { PEDIDOS_INICIAIS_MOCK } from '@/mocks/orders-mock';
import { OrderCard } from './order-card';
import { NewOrderModal } from './new-order-modal';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export function OrdersView() {
  // Estado local dos pedidos (sem consumir back-end ainda)
  const [pedidos, setPedidos] = useState<Pedido[]>(PEDIDOS_INICIAIS_MOCK);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Métrica calculada do Total de Pedidos
  const metricas = useMemo(() => {
    const totalPedidos = pedidos.length;
    const pendentes = pedidos.filter((p) => p.status === 'pendente').length;
    return { totalPedidos, pendentes };
  }, [pedidos]);

  // Atualização de status do pedido in-memory
  function handleUpdateStatus(idPedido: string, novoStatus: StatusPedido) {
    setPedidos((prev) =>
      prev.map((pedido) =>
        pedido.idPedido === idPedido ? { ...pedido, status: novoStatus } : pedido
      )
    );
  }

  // Adição de novo pedido in-memory
  function handleSaveOrder(novoPedido: Pedido) {
    setPedidos((prev) => [novoPedido, ...prev]);
  }

  return (
    <div className="space-y-8">
      {/* ── Topo: Card de Total de Pedidos na cor #1E2782 & Ação de Novo Pedido ── */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Card Único Total de Pedidos (#1E2782) */}
        <div className="rounded-2xl shadow-xs bg-[#1E2782] border-2 border-[#1E2782] text-[#FBF5EA] p-4 min-w-[220px]">
          <span className="block text-xs font-medium text-[#FBF5EA]/80">Total de Pedidos</span>
          <span className="font-serif text-3xl font-bold text-[#FBF5EA] mt-0.5 block">
            {metricas.totalPedidos}
          </span>
          <span className="block text-[11px] text-[#D7B079] mt-0.5 font-medium">
            {metricas.pendentes} pendente(s)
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
          <Badge variant="ocre">Dados Locais (Mock In-Memory)</Badge>
        </div>

        {pedidos.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-[#D7B079] bg-[#FBF5EA] p-8 text-center">
            <p className="font-serif text-base font-bold text-[#82591E]">
              Nenhum pedido registrado
            </p>
            <p className="text-xs text-[#6B5A45] mt-1">
              Clique em &quot;+ Novo Pedido&quot; para registrar o primeiro pedido.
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
              />
            ))}
          </div>
        )}
      </div>

      {/* ── Modal de Novo Pedido ── */}
      <NewOrderModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSaveOrder={handleSaveOrder}
      />
    </div>
  );
}
