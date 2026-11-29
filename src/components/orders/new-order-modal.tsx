'use client';

import React, { useState, useMemo } from 'react';
import { Pedido, ItemDoPedido, ProdutoPedido, FormaPagamento, toProdutoPedido } from '@/types/order';
import { useProducts } from '@/hooks/use-products';
import { useCreateOrder } from '@/hooks/use-orders';
import { Modal } from '@/components/ui/modal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

interface NewOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveOrder?: (novoPedido: Pedido) => void;
}

interface ItemSelecionado {
  produto: ProdutoPedido;
  quantidade: number;
  observacoes?: string;
}

export function NewOrderModal({ isOpen, onClose, onSaveOrder }: NewOrderModalProps) {
  // Consome os produtos diretamente do Back4App através da camada de serviço / BFF
  const { data: produtosBack4App, isLoading: isLoadingProdutos, isError: isErrorProdutos, refetch } = useProducts();

  // Mutação para registrar o pedido no Back4App
  const createOrderMutation = useCreateOrder();

  const [clienteNome, setClienteNome] = useState('');
  const [formaPagamento, setFormaPagamento] = useState<FormaPagamento>('pix');
  const [observacoesGerais, setObservacoesGerais] = useState('');
  const [itensSelecionados, setItensSelecionados] = useState<ItemSelecionado[]>([]);
  const [erroValidacao, setErroValidacao] = useState('');

  // Converte os produtos retornados do Back4App para o contrato de ProdutoPedido (sem mocks)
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

    if (!clienteNome.trim()) {
      setErroValidacao('Informe o nome do cliente.');
      return;
    }

    if (itensSelecionados.length === 0) {
      setErroValidacao('Adicione pelo menos um produto ao pedido.');
      return;
    }

    const agora = new Date();
    const numeroAleatorio = Math.floor(1000 + Math.random() * 9000);
    const idPedidoGerado = `PED-${agora.getFullYear()}-${numeroAleatorio}`;

    const itensMapeados: ItemDoPedido[] = itensSelecionados.map((item, index) => ({
      idItem: `ITEM-${idPedidoGerado}-${index + 1}`,
      idPedido: idPedidoGerado,
      idProduto: item.produto.idProduto,
      produto: item.produto,
      quantidade: item.quantidade,
      precoUnitario: item.produto.preco,
      subtotal: item.produto.preco * item.quantidade,
      observacoes: item.observacoes,
    }));

    // Envia para o Back4App através da API Route
    createOrderMutation.mutate(
      {
        clienteNome: clienteNome.trim(),
        formaPagamento,
        itens: itensMapeados,
        observacoesGerais: observacoesGerais.trim() || undefined,
      },
      {
        onSuccess: (novoPedidoSalvo) => {
          if (onSaveOrder) {
            onSaveOrder(novoPedidoSalvo);
          }
          handleReset();
          onClose();
        },
        onError: (error) => {
          setErroValidacao(error instanceof Error ? error.message : 'Falha ao registrar pedido no Back4App.');
        },
      }
    );
  }

  function handleReset() {
    setClienteNome('');
    setFormaPagamento('pix');
    setObservacoesGerais('');
    setItensSelecionados([]);
    setErroValidacao('');
  }

  const formatarMoeda = (valor: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valor);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      title="Novo Pedido"
      description="Preencha os dados do cliente e selecione os produtos vindos do Back4App para compor o pedido."
      footer={
        <div className="flex w-full items-center justify-between gap-3">
          <div className="text-left">
            <span className="block text-[11px] text-[#6B5A45]">Total Acumulado:</span>
            <span className="font-serif text-lg font-bold text-[#1E2782]">
              {formatarMoeda(valorTotal)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              disabled={createOrderMutation.isPending}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              form="form-novo-pedido"
              variant="primary"
              isLoading={createOrderMutation.isPending}
            >
              Confirmar Pedido
            </Button>
          </div>
        </div>
      }
    >
      <form id="form-novo-pedido" onSubmit={handleSubmit} className="space-y-5">
        {erroValidacao && (
          <div
            role="alert"
            className="rounded-lg bg-[#823B1E]/10 border border-[#823B1E] p-3 text-xs font-medium text-[#823B1E]"
          >
            {erroValidacao}
          </div>
        )}

        {/* Dados Básicos do Pedido */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Nome do Cliente"
            placeholder="Ex: Clara Ribeiro"
            value={clienteNome}
            onChange={(e) => setClienteNome(e.target.value)}
            required
            disabled={createOrderMutation.isPending}
          />

          <div>
            <label className="block text-xs font-medium text-[#2A1D10] mb-1">
              Forma de Pagamento
            </label>
            <select
              value={formaPagamento}
              onChange={(e) => setFormaPagamento(e.target.value as FormaPagamento)}
              disabled={createOrderMutation.isPending}
              className="w-full rounded-lg border border-[#D7B079] bg-white px-3 py-2 text-sm text-[#2A1D10] focus:border-[#1E5B82] focus:outline-none focus:ring-2 focus:ring-[#1E5B82]/20 disabled:opacity-50"
            >
              <option value="pix">PIX</option>
              <option value="cartao_credito">Cartão de Crédito</option>
              <option value="cartao_debito">Cartão de Débito</option>
              <option value="dinheiro">Dinheiro</option>
            </select>
          </div>
        </div>

        {/* Catálogo de Produtos da Tabela do Back4App para Relação N:N */}
        <div className="border-t border-[#D7B079]/40 pt-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-serif text-sm font-bold text-[#1E2782]">
                  Produtos do Back4App (Tabela &apos;Produto&apos;)
                </h4>
                <span className="inline-flex items-center rounded-full bg-[#1E5B82]/10 px-2 py-0.5 text-[10px] font-semibold text-[#1E5B82] border border-[#1E5B82]/30">
                  Live DB
                </span>
              </div>
              <p className="text-xs text-[#6B5A45]">
                Campos mapeados: idProduto (PK), nome, descricao, preco, categoria.
              </p>
            </div>

            {isErrorProdutos && (
              <button
                type="button"
                onClick={() => refetch()}
                className="text-xs text-[#823B1E] underline hover:text-[#823B1E]/80"
              >
                Tentar recarregar
              </button>
            )}
          </div>

          {/* Grid de Seleção de Produtos do Back4App */}
          <div className="max-h-56 overflow-y-auto space-y-2 pr-1 rounded-lg border border-[#D7B079]/30 bg-[#F1E4CC]/20 p-2">
            {isLoadingProdutos ? (
              <div className="space-y-2 py-4 text-center">
                <div className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-[#1E5B82] border-t-transparent" />
                <p className="text-xs text-[#6B5A45]">Carregando produtos do Back4App...</p>
              </div>
            ) : produtosDisponiveis.length === 0 ? (
              <p className="text-xs text-center text-[#6B5A45] py-4">
                Nenhum produto cadastrado na tabela do Back4App.
              </p>
            ) : (
              produtosDisponiveis.map((prod) => {
                const itemExistente = itensSelecionados.find(
                  (item) => item.produto.idProduto === prod.idProduto
                );

                return (
                  <div
                    key={prod.idProduto}
                    className="flex flex-col gap-2 rounded-lg border border-[#D7B079]/40 bg-white p-2.5 sm:flex-row sm:items-center sm:justify-between shadow-2xs hover:border-[#1E5B82]/50 transition-colors"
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
                        variant={itemExistente ? 'marinho' : 'primary'}
                        onClick={() => handleAdicionarProduto(prod)}
                        disabled={createOrderMutation.isPending}
                        className="text-xs py-1 px-2.5 cursor-pointer"
                      >
                        {itemExistente ? `+ 1 (${itemExistente.quantidade})` : 'Adicionar'}
                      </Button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Resumo dos Produtos Vinculados ao Pedido (N:N) */}
        <div className="rounded-xl border border-[#D7B079] bg-[#F1E4CC]/40 p-3.5">
          <h4 className="font-serif text-xs font-bold uppercase tracking-wider text-[#1E2782] mb-2 flex items-center justify-between">
            <span>Produtos Selecionados ({itensSelecionados.length})</span>
            <span className="font-sans font-normal text-[#6B5A45] lowercase">
              subtotal: <strong className="text-[#1E2782] font-serif text-sm">{formatarMoeda(valorTotal)}</strong>
            </span>
          </h4>

          {itensSelecionados.length === 0 ? (
            <p className="text-xs text-[#6B5A45] italic py-3 text-center">
              Nenhum produto adicionado ainda. Escolha produtos do catálogo acima.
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
                      disabled={createOrderMutation.isPending}
                      onClick={() => handleAlterarQuantidade(item.produto.idProduto, -1)}
                      className="h-6 w-6 rounded bg-[#F1E4CC] text-[#2A1D10] font-bold hover:bg-[#D7B079]/50 flex items-center justify-center cursor-pointer disabled:opacity-50"
                      title="Diminuir quantidade"
                    >
                      -
                    </button>
                    <span className="w-5 text-center font-bold text-xs">
                      {item.quantidade}
                    </span>
                    <button
                      type="button"
                      disabled={createOrderMutation.isPending}
                      onClick={() => handleAlterarQuantidade(item.produto.idProduto, 1)}
                      className="h-6 w-6 rounded bg-[#F1E4CC] text-[#2A1D10] font-bold hover:bg-[#D7B079]/50 flex items-center justify-center cursor-pointer disabled:opacity-50"
                      title="Aumentar quantidade"
                    >
                      +
                    </button>
                    <span className="font-serif font-bold text-xs text-[#1E2782] w-16 text-right">
                      {formatarMoeda(item.produto.preco * item.quantidade)}
                    </span>
                    <button
                      type="button"
                      disabled={createOrderMutation.isPending}
                      onClick={() => handleRemoverItem(item.produto.idProduto)}
                      className="text-[#823B1E] hover:underline text-[11px] ml-1 cursor-pointer disabled:opacity-50"
                      title="Remover produto do pedido"
                    >
                      remover
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Observações Gerais */}
        <div>
          <label className="block text-xs font-medium text-[#2A1D10] mb-1">
            Observações Gerais do Pedido
          </label>
          <textarea
            rows={2}
            value={observacoesGerais}
            onChange={(e) => setObservacoesGerais(e.target.value)}
            disabled={createOrderMutation.isPending}
            placeholder="Ex: Entregar na Mesa 2, embalar para presente, etc."
            className="w-full rounded-lg border border-[#D7B079] bg-white px-3 py-2 text-xs text-[#2A1D10] focus:border-[#1E5B82] focus:outline-none focus:ring-2 focus:ring-[#1E5B82]/20 disabled:opacity-50"
          />
        </div>
      </form>
    </Modal>
  );
}
