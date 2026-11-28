import { Badge } from '@/components/ui/badge';
import { LoyaltyCard, POINTS_GOAL } from '@/types/loyalty';

interface LoyaltyCardItemProps {
  card: LoyaltyCard;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('pt-BR');
}


// Cartão visual de um cliente: nome, pontos, barra de progresso e data de emissão.

export function LoyaltyCardItem({ card }: LoyaltyCardItemProps) {
  const reachedGoal = card.pontos >= POINTS_GOAL;
  const progress = Math.min((card.pontos / POINTS_GOAL) * 100, 100);
  const missing = POINTS_GOAL - card.pontos;

  return (
    <article className="flex flex-col justify-between gap-6 rounded-2xl bg-marinho p-6 text-papel shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="whitespace-nowrap text-xs uppercase tracking-widest text-areia">Cartão Fidelidade</p>
          <h3 className="mt-1 truncate font-serif text-xl font-bold">{card.nomeCliente}</h3>
        </div>
        {reachedGoal && (
          <Badge variant="areia" className="shrink-0 whitespace-nowrap">
            Recompensa disponível
          </Badge>
        )}
      </div>

      <div>
        <p className="text-sm text-papel/80">Pontos</p>
        <p className="font-sans text-4xl font-extrabold">{card.pontos}</p>

        <div
          className="mt-3 h-2 w-full overflow-hidden rounded-full bg-papel/20"
          role="progressbar"
          aria-valuenow={Math.min(card.pontos, POINTS_GOAL)}
          aria-valuemin={0}
          aria-valuemax={POINTS_GOAL}
          aria-label={`Progresso de pontos de ${card.nomeCliente}`}
        >
          <div className="h-full rounded-full bg-areia" style={{ width: `${progress}%` }} />
        </div>
        <p className="mt-2 text-xs text-papel/80">
          {reachedGoal
            ? 'Meta atingida! Troque por um café grátis.'
            : `Faltam ${missing} pontos para a recompensa`}
        </p>
      </div>

      <p className="border-t border-papel/20 pt-3 text-xs text-papel/80">
        Emitido em {formatDate(card.dataEmissao)}
      </p>
    </article>
  );
}
