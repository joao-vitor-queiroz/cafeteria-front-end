'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Pedido, ItemDoPedido, ProdutoPedido, FormaPagamento, toProdutoPedido } from '@/types/order';
import { useProducts } from '@/hooks/use-products';
import { useUpdateOrder } from '@/hooks/use-orders';
import { Modal } from '@/components/ui/modal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

interface EditOrderModalProps {
  pedido: Pedido | null;
  isOpen: boolean;
  onClose: () => void;
}

interface ItemSelecionado {
  produto: ProdutoPedido;
  quantidade: number;
  observacoes?: string;
}

export function EditOrderModal({ pedido, isOpen, onClose }: EditOrderModalProps) {
  const { data: produtosBack4App, isLoading: isLoadingProdutos } = useProducts();
  const updateOrderMutation = useUpdateOrder();

  const [clienteNome, setClienteNome] = useState('');
  const [formaPagamento, setFormaPagamento] = useState<FormaPagamento>('pix');
  const [observacoesGerais, setObservacoesGerais] = useState('');
  const [itensSelecionados, setItensSelecionados] = useState<ItemSelecionado[]>([]);
  const [erroValidacao, setErroValidacao] = useState('');

  // Carrega os dados do pedido ao abrir o modal
  useEffect(() => {
    if (pedido) {
      setClienteNome(pedido.clienteNome);
      setFormaPagamento(pedido.formaPagamento);
      setObservacoesGerais(pedido.observacoesGerais || '');
      setItensSelecionados(
        pedido.itens.map((it) => ({
          produto: it.produto,
          quantidade: it.quantidade,
          observacoes: it.observacoes,
        }))
      );
      setErroValidacao('');
    }
  }, [pedido]);

  const produtosDisponiveis: ProdutoPedido[] = useMemo(() => {
    if (produtosBack4App && produtosBack4App.length > 0) {
      return produtosBack4App.map(toProdutoPedido);
    }
    return [];
  }, [produtosBack4App]);

  function handleAdicionarProduto(produto: ProdutoPedido) {
    setErroValidacao('');
    setItensSelecionados((prev) => {
      const idx = prev.findIndex((item) => item.produto.idProduto === produto.idProduto);
      if (idx > -1) {
        const novo = [...prev];
        novo[idx] = { ...novo[idx], quantidade: novo[idx].quantidade + 1 };
        return novo;
      }
      return [...prev, { produto, quantidade: 1 }];
    });
  }

  function handleAlterarQuantidade(idProduto: string, delta: number) {
    setItensSelecionados((prev) => {
      return prev
        .map((item) => {
          if (item.produto.idProduto === idProduto) {
            const novaQtd = item.quantidade + delta;
            return novaQtd > 0 ? { ...item, quantidade: novaQtd } : null;
          }
          return item;
        })
        .filter(Boolean) as ItemSelecionado[];
    });
  }

  function handleRemoverItem(idProduto: string) {
    setItensSelecionados((prev) => prev.filter((item) => item.produto.idProduto !== idProduto));
  }

  const valorTotal = itensSelecionados.reduce(
    (acc, item) => acc + item.produto.preco * item.quantidade,
    0
  );

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!pedido) return;

    if (!clienteNome.trim()) {
      setErroValidacao('Informe o nome do cliente.');
      return;
    }

    if (itensSelecionados.length === 0) {
      setErroValidacao('O pedido deve conter pelo menos um produto.');
      return;
    }

    const itensMapeados: ItemDoPedido[] = itensSelecionados.map((item, index) => ({
      idItem: `ITEM-${pedido.idPedido}-${index + 1}`,
      idPedido: pedido.idPedido,
      idProduto: item.produto.idProduto,
      produto: item.produto,
      quantidade: item.quantidade,
      precoUnitario: item.produto.preco,
      subtotal: item.produto.preco * item.quantidade,
      observacoes: item.observacoes,
    }));

    updateOrderMutation.mutate(
      {
        idPedido: pedido.idPedido,
        clienteNome: clienteNome.trim(),
        formaPagamento,
        itens: itensMapeados,
        observacoesGerais: observacoesGerais.trim() || undefined,
      },
      {
        onSuccess: () => {
          onClose();
        },
        onError: (err) => {
          setErroValidacao(err instanceof Error ? err.message : 'Falha ao atualizar o pedido no Back4App.');
        },
      }
    );
  }

  const formatarMoeda = (valor: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valor);

  if (!pedido) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      title={`Editar Pedido ${pedido.numeroPedido}`}
      description="Altere os dados do cliente, forma de pagamento ou os produtos associados ao pedido."
      footer={
        <div className="flex w-full items-center justify-between gap-3">
          <div className="text-left">
            <span className="block text-[11px] text-[#6B5A45]">Total Atualizado:</span>
            <span className="font-serif text-lg font-bold text-[#1E2782]">
              {formatarMoeda(valorTotal)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              disabled={updateOrderMutation.isPending}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              form="form-editar-pedido"
              variant="primary"
              isLoading={updateOrderMutation.isPending}
            >
              Salvar Alterações
            </Button>
          </div>
        </div>
      }
    >
      <form id="form-editar-pedido" onSubmit={handleSubmit} className="space-y-5">
        {erroValidacao && (
          <div
            role="alert"
            className="rounded-lg bg-[#823B1E]/10 border border-[#823B1E] p-3 text-xs font-medium text-[#823B1E]"
          >
            {erroValidacao}
          </div>
        )}

        {/* Dados Básicos */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Nome do Cliente"
            placeholder="Ex: Clara Ribeiro"
            value={clienteNome}
            onChange={(e) => setClienteNome(e.target.value)}
            required
            disabled={updateOrderMutation.isPending}
          />

          <div>
            <label className="block text-xs font-medium text-[#2A1D10] mb-1">
              Forma de Pagamento
            </label>
            <select
              value={formaPagamento}
              onChange={(e) => setFormaPagamento(e.target.value as FormaPagamento)}
              disabled={updateOrderMutation.isPending}
              className="w-full rounded-lg border border-[#D7B079] bg-white px-3 py-2 text-sm text-[#2A1D10] focus:border-[#1E5B82] focus:outline-none focus:ring-2 focus:ring-[#1E5B82]/20"
            >
              <option value="pix">PIX</option>
              <option value="cartao_credito">Cartão de Crédito</option>
              <option value="cartao_debito">Cartão de Débito</option>
              <option value="dinheiro">Dinheiro</option>
            </select>
          </div>
        </div>

        {/* Catálogo de Produtos para Adicionar */}
        <div className="border-t border-[#D7B079]/40 pt-4">
          <div className="mb-2">
            <h4 className="font-serif text-sm font-bold text-[#1E2782]">
              Adicionar Mais Produtos (Tabela Back4App)
            </h4>
            <p className="text-xs text-[#6B5A45]">
              Clique em &quot;Adicionar&quot; para incluir novos itens neste pedido.
            </p>
          </div>

          <div className="max-h-48 overflow-y-auto space-y-2 pr-1 rounded-lg border border-[#D7B079]/30 bg-[#F1E4CC]/20 p-2">
            {isLoadingProdutos ? (
              <p className="text-xs text-center text-[#6B5A45] py-3">Carregando catálogo...</p>
            ) : (
              produtosDisponiveis.map((prod) => (
                <div
                  key={prod.idProduto}
                  className="flex flex-col gap-2 rounded-lg border border-[#D7B079]/40 bg-white p-2.5 sm:flex-row sm:items-center sm:justify-between shadow-2xs"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-bold text-[#82591E] bg-[#F1E4CC] px-1.5 py-0.5 rounded border border-[#D7B079]/40">
                        PK: {prod.idProduto}
                      </span>
                      <Badge variant="areia" className="text-[10px] py-0 px-1.5">
                        {prod.categoria}
                      </Badge>
                      <strong className="text-xs text-[#1E2782] font-serif">
                        {prod.nome}
                      </strong>
                    </div>
                    <p className="text-[11px] text-[#6B5A45] line-clamp-1">
                      {prod.descricao}
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                    <span className="font-serif text-xs font-bold text-[#2A1D10]">
                      {formatarMoeda(prod.preco)}
                    </span>
                    <Button
                      type="button"
                      size="sm"
                      variant="primary"
                      onClick={() => handleAdicionarProduto(prod)}
                      disabled={updateOrderMutation.isPending}
                      className="text-xs py-1 px-2.5 cursor-pointer"
                    >
                      Adicionar
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Itens do Pedido */}
        <div className="rounded-xl border border-[#D7B079] bg-[#F1E4CC]/40 p-3.5">
          <h4 className="font-serif text-xs font-bold uppercase tracking-wider text-[#1E2782] mb-2 flex items-center justify-between">
            <span>Itens no Pedido ({itensSelecionados.length})</span>
            <span className="font-sans font-normal text-[#6B5A45] lowercase">
              total: <strong className="text-[#1E2782] font-serif text-sm">{formatarMoeda(valorTotal)}</strong>
            </span>
          </h4>

          {itensSelecionados.length === 0 ? (
            <p className="text-xs text-[#6B5A45] italic py-3 text-center">
              Nenhum item selecionado.
            </p>
          ) : (
            <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
              {itensSelecionados.map((item) => (
                <div
                  key={item.produto.idProduto}
                  className="flex items-center justify-between rounded-md bg-white p-2 text-xs border border-[#D7B079]/30"
                >
                  <div className="min-w-0 flex-1 pr-2">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[10px] text-[#82591E] font-bold">
                        {item.produto.idProduto}
                      </span>
                      <span className="font-semibold text-[#2A1D10] truncate">
                        {item.produto.nome}
                      </span>
                    </div>
                    <span className="text-[11px] text-[#6B5A45]">
                      {formatarMoeda(item.produto.preco)} un.
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={updateOrderMutation.isPending}
                      onClick={() => handleAlterarQuantidade(item.produto.idProduto, -1)}
                      className="h-6 w-6 rounded bg-[#F1E4CC] text-[#2A1D10] font-bold hover:bg-[#D7B079]/50 flex items-center justify-center cursor-pointer disabled:opacity-50"
                    >
                      -
                    </button>
                    <span className="w-5 text-center font-bold text-xs">
                      {item.quantidade}
                    </span>
                    <button
                      type="button"
                      disabled={updateOrderMutation.isPending}
                      onClick={() => handleAlterarQuantidade(item.produto.idProduto, 1)}
                      className="h-6 w-6 rounded bg-[#F1E4CC] text-[#2A1D10] font-bold hover:bg-[#D7B079]/50 flex items-center justify-center cursor-pointer disabled:opacity-50"
                    >
                      +
                    </button>
                    <span className="font-serif font-bold text-xs text-[#1E2782] w-16 text-right">
                      {formatarMoeda(item.produto.preco * item.quantidade)}
                    </span>
                    <button
                      type="button"
                      disabled={updateOrderMutation.isPending}
                      onClick={() => handleRemoverItem(item.produto.idProduto)}
                      className="text-[#823B1E] hover:underline text-[11px] ml-1 cursor-pointer disabled:opacity-50"
                    >
                      remover
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Observações */}
        <div>
          <label className="block text-xs font-medium text-[#2A1D10] mb-1">
            Observações Gerais
          </label>
          <textarea
            rows={2}
            value={observacoesGerais}
            onChange={(e) => setObservacoesGerais(e.target.value)}
            disabled={updateOrderMutation.isPending}
            className="w-full rounded-lg border border-[#D7B079] bg-white px-3 py-2 text-xs text-[#2A1D10] focus:border-[#1E5B82] focus:outline-none"
          />
        </div>
      </form>
    </Modal>
  );
}
