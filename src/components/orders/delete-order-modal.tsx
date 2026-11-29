'use client';

import React from 'react';
import { Pedido } from '@/types/order';
import { useDeleteOrder } from '@/hooks/use-orders';
import { Modal } from '@/components/ui/modal';
import { Button } from '@/components/ui/button';

interface DeleteOrderModalProps {
  pedido: Pedido | null;
  isOpen: boolean;
  onClose: () => void;
}

export function DeleteOrderModal({ pedido, isOpen, onClose }: DeleteOrderModalProps) {
  const deleteOrderMutation = useDeleteOrder();

  if (!pedido) return null;

  function handleConfirmDelete() {
    if (!pedido) return;
    deleteOrderMutation.mutate(pedido.idPedido, {
      onSuccess: () => {
        onClose();
      },
    });
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="sm"
      title="Excluir Pedido"
      description="Esta ação removerá o pedido definitivamente do banco de dados."
      footer={
        <div className="flex w-full items-center justify-end gap-2">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={deleteOrderMutation.isPending}
          >
            Cancelar
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleConfirmDelete}
            isLoading={deleteOrderMutation.isPending}
          >
            Excluir Definitivamente
          </Button>
        </div>
      }
    >
      <div className="space-y-3 py-2 text-xs text-[#6B5A45]">
        <p>
          Tem certeza de que deseja excluir o pedido{' '}
          <strong className="text-[#1E2782] font-semibold">{pedido.numeroPedido}</strong>{' '}
          do cliente <strong className="text-[#2A1D10]">{pedido.clienteNome}</strong>?
        </p>
        <div className="rounded-lg bg-[#823B1E]/10 border border-[#823B1E]/30 p-2.5 text-[#823B1E]">
          <strong>Atenção:</strong> Os dados associados e itens vinculados a este pedido serão permanentemente apagados do Back4App.
        </div>
      </div>
    </Modal>
  );
}
