import React from 'react';
import { Pedido, StatusPedido } from '@/types/order';
import {
  Card,
  CardHeader,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { OrderStatusBadge } from './order-status-badge';
import { OrderProductItem } from './order-product-item';

interface OrderCardProps {
  pedido: Pedido;
  onUpdateStatus?: (idPedido: string, novoStatus: StatusPedido) => void;
  onEdit?: (pedido: Pedido) => void;
  onDelete?: (pedido: Pedido) => void;
}

export function OrderCard({ pedido, onUpdateStatus, onEdit, onDelete }: OrderCardProps) {
  const dataFormatada = new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(new Date(pedido.dataCriacao));

  const totalFormatado = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(pedido.valorTotal);

  const formasPagamentoMap = {
    pix: 'PIX',
    cartao_credito: 'Cartão de Crédito',
    cartao_debito: 'Cartão de Débito',
    dinheiro: 'Dinheiro',
  };

  return (
    <Card variant="paper" className="transition-all hover:shadow-md border-[#D7B079]">
      {/* Cabeçalho do Pedido */}
      <CardHeader className="border-b border-[#D7B079]/30 pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="font-serif text-lg font-bold text-[#1E2782]">
              {pedido.numeroPedido}
            </span>
            <OrderStatusBadge status={pedido.status} />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-right text-xs text-[#6B5A45]">{dataFormatada}</span>

            {/* Ações Rápidas de Editar e Excluir no Cabeçalho */}
            {onEdit && (
              <button
                type="button"
                onClick={() => onEdit(pedido)}
                className="text-xs font-medium text-[#1E5B82] hover:underline cursor-pointer ml-1"
                title="Editar dados e produtos deste pedido"
              >
                Editar
              </button>
            )}

            {onDelete && (
              <button
                type="button"
                onClick={() => onDelete(pedido)}
                className="text-xs font-medium text-[#823B1E] hover:underline cursor-pointer ml-1"
                title="Excluir este pedido definitivamente do Back4App"
              >
                Excluir
              </button>
            )}
          </div>
        </div>

        <CardDescription className="pt-1 flex flex-wrap items-center justify-between text-xs text-[#6B5A45]">
          <span>
            Cliente: <strong className="text-[#2A1D10]">{pedido.clienteNome}</strong>
          </span>
          <span>
            Pagamento: <strong className="text-[#82591E]">{formasPagamentoMap[pedido.formaPagamento] || pedido.formaPagamento}</strong>
          </span>
        </CardDescription>
      </CardHeader>

      {/* Conteúdo: Lista de Produtos associados (N:N) */}
      <CardContent className="space-y-3 py-4">
        <div className="flex items-center justify-between">
          <h5 className="font-serif text-xs font-bold uppercase tracking-wider text-[#82591E]">
            Produtos Vinculados ({pedido.itens.length} {pedido.itens.length === 1 ? 'item' : 'itens'})
          </h5>
          <span className="text-[11px] text-[#6B5A45]">
            Relação N:N (Pedido x Produto)
          </span>
        </div>

        {/* Linhas de Produtos */}
        <div className="space-y-2">
          {pedido.itens.map((item) => (
            <OrderProductItem key={item.idItem} item={item} />
          ))}
        </div>

        {pedido.observacoesGerais && (
          <div className="rounded-lg bg-[#F1E4CC]/60 p-2 text-xs text-[#6B5A45] border border-[#D7B079]/30">
            <strong>Observação Geral:</strong> {pedido.observacoesGerais}
          </div>
        )}
      </CardContent>

      {/* Rodapé com Total e Ações Rápidas de Ciclo de Vida */}
      <CardFooter className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D7B079]/30 pt-3">
        <div>
          <span className="block text-xs text-[#6B5A45]">Total do Pedido:</span>
          <span className="font-serif text-xl font-bold text-[#1E2782]">
            {totalFormatado}
          </span>
        </div>

        {/* Ações de Status e Ciclo de Vida */}
        {onUpdateStatus && (
          <div className="flex flex-wrap items-center gap-2">
            {pedido.status === 'pendente' && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => onUpdateStatus(pedido.idPedido, 'em_preparo')}
              >
                Iniciar Preparo
              </Button>
            )}

            {pedido.status === 'em_preparo' && (
              <Button
                variant="marinho"
                size="sm"
                onClick={() => onUpdateStatus(pedido.idPedido, 'pronto')}
              >
                Marcar como Pronto
              </Button>
            )}

            {pedido.status === 'pronto' && (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => onUpdateStatus(pedido.idPedido, 'entregue')}
              >
                Concluir Entrega
              </Button>
            )}

            {pedido.status !== 'cancelado' && pedido.status !== 'entregue' && (
              <Button
                variant="destructive"
                size="sm"
                onClick={() => onUpdateStatus(pedido.idPedido, 'cancelado')}
              >
                Cancelar
              </Button>
            )}
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
