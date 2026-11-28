'use client';

import { useLoyaltyCards } from '@/hooks/use-loyalty-cards';
import { LoyaltyCardItem } from './loyalty-card';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';


// Lista de cartões: trata carregando, erro, vazio e sucesso.

export function LoyaltyList() {
  const { data: cards, isLoading, isError, refetch } = useLoyaltyCards();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-56 animate-pulse rounded-2xl bg-linho" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="space-y-4">
        <Alert variant="error" title="Não foi possível carregar">
          Tivemos um problema ao buscar os cartões fidelidade.
        </Alert>
        <Button variant="secondary" onClick={() => refetch()}>
          Tentar novamente
        </Button>
      </div>
    );
  }

  if (!cards || cards.length === 0) {
    return <Alert variant="neutral">Nenhum cartão fidelidade emitido ainda.</Alert>;
  }

  const totalPoints = cards.reduce((sum, card) => sum + card.pontos, 0);

  return (
    <div className="space-y-6">
      <p className="text-sm text-cinza-quente">
        {cards.length} {cards.length === 1 ? 'cartão emitido' : 'cartões emitidos'} ·{' '}
        {totalPoints} pontos no total
      </p>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <LoyaltyCardItem key={card.id} card={card} />
        ))}
      </div>
    </div>
  );
}
