'use client';

import { useLoyaltyCards } from '@/hooks/use-loyalty-cards';


// Resumo para a Home: quantidade de cartões e total de pontos.
 
export function LoyaltySummary() {
  const { data: cards, isLoading, isError } = useLoyaltyCards();

  const totalCards = cards?.length ?? 0;
  const totalPoints = cards?.reduce((sum, card) => sum + card.pontos, 0) ?? 0;
  const empty = isLoading || isError;

  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="rounded-xl bg-marinho p-5 text-papel">
        <p className="text-sm text-papel/80">Cartões emitidos</p>
        <p className="font-sans text-3xl font-extrabold">{empty ? '–' : totalCards}</p>
      </div>
      <div className="rounded-xl bg-marinho p-5 text-papel">
        <p className="text-sm text-papel/80">Pontos acumulados</p>
        <p className="font-sans text-3xl font-extrabold">{empty ? '–' : totalPoints}</p>
      </div>
    </div>
  );
}
