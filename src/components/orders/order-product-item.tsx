import React from 'react';
import { ItemDoPedido } from '@/types/order';
import { Badge } from '@/components/ui/badge';

interface OrderProductItemProps {
  item: ItemDoPedido;
}

/**
 * Exibe o Produto vinculado ao Pedido (relação N:N).
 * Contém com clareza os campos obrigatórios:
 * - idProduto (PK)
 * - nome
 * - descricao
 * - preco
 * - categoria
 */
export function OrderProductItem({ item }: OrderProductItemProps) {
  const { produto, quantidade, subtotal, observacoes } = item;
  const { idProduto, nome, descricao, preco, categoria } = produto;

  const precoFormatado = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(preco);

  const subtotalFormatado = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(subtotal);

  return (
    <div className="flex flex-col gap-2 rounded-xl border border-[#D7B079]/40 bg-[#FBF5EA] p-3.5 transition-colors hover:border-[#1E5B82]/50 sm:flex-row sm:items-center sm:justify-between">
      {/* Detalhes do Produto */}
      <div className="flex-1 min-w-0 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          {/* Campo: idProduto (PK) */}
          <span
            className="rounded bg-[#F1E4CC] px-2 py-0.5 font-mono text-[11px] font-bold text-[#82591E] border border-[#D7B079]/60"
            title="Chave Primária (PK) do Produto"
          >
            PK: {idProduto}
          </span>

          {/* Campo: categoria */}
          <Badge variant="areia" className="text-[11px]">
            {categoria}
          </Badge>

          {/* Campo: nome */}
          <h4 className="font-serif text-sm font-bold text-[#1E2782] sm:text-base truncate">
            {nome}
          </h4>
        </div>

        {/* Campo: descricao */}
        <p className="text-xs text-[#6B5A45] leading-relaxed line-clamp-2">
          {descricao}
        </p>

        {observacoes && (
          <p className="text-[11px] font-medium text-[#823B1E] italic">
            Obs: {observacoes}
          </p>
        )}
      </div>

      {/* Valores e Quantidade */}
      <div className="flex items-center justify-between gap-4 border-t border-[#D7B079]/30 pt-2 sm:border-t-0 sm:pt-0 sm:text-right shrink-0">
        <div>
          {/* Campo: preco */}
          <span className="block text-[11px] text-[#6B5A45]">
            {quantidade}x de {precoFormatado}
          </span>
          <span className="font-serif text-sm font-bold text-[#2A1D10]">
            {subtotalFormatado}
          </span>
        </div>
      </div>
    </div>
  );
}
