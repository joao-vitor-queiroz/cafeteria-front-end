import { Card, Badge } from '@/components/ui';
import { LoyaltyCard, POINTS_GOAL } from '@/types/loyalty';

interface LoyaltyCardItemProps {
  card: LoyaltyCard;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('pt-BR');
}

/**
 * Cartão visual de fidelidade de um cliente utilizando o componente reutilizável Card (marinho).
 */
export function LoyaltyCardItem({ card }: LoyaltyCardItemProps) {
  const reachedGoal = card.pontos >= POINTS_GOAL;
  const progress = Math.min((card.pontos / POINTS_GOAL) * 100, 100);
  const missing = POINTS_GOAL - card.pontos;
  // Cartões sem cliente vinculado mostram um aviso em vez de ficar sem título
  const nome = card.nomeCliente ?? 'Cliente não vinculado';

  return (
    <Card variant="marinho" className="flex flex-col justify-between gap-6 shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="whitespace-nowrap text-xs uppercase tracking-widest text-[#D7B079]">
            Cartão Fidelidade
          </p>
          <h3
            className={`mt-1 truncate font-serif text-xl font-bold ${
              card.nomeCliente ? 'text-white' : 'text-white/60 italic'
            }`}
          >
            {nome}
          </h3>
          {card.emailCliente && (
            <p className="truncate text-xs text-white/70">{card.emailCliente}</p>
          )}
        </div>
        {reachedGoal && (
          <Badge variant="areia" className="shrink-0 whitespace-nowrap">
            Recompensa disponível
          </Badge>
        )}
      </div>

      <div>
        <p className="text-sm text-white/80">Pontos</p>
        <p className="font-sans text-4xl font-extrabold text-white">{card.pontos}</p>

        <div
          className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/20"
          role="progressbar"
          aria-valuenow={Math.min(card.pontos, POINTS_GOAL)}
          aria-valuemin={0}
          aria-valuemax={POINTS_GOAL}
          aria-label={`Progresso de pontos de ${nome}`}
        >
          <div className="h-full rounded-full bg-[#D7B079]" style={{ width: `${progress}%` }} />
        </div>
        <p className="mt-2 text-xs text-white/80">
          {reachedGoal
            ? 'Meta atingida! Troque por um café grátis.'
            : `Faltam ${missing} pontos para a recompensa`}
        </p>
      </div>

      <p className="border-t border-white/20 pt-3 text-xs text-white/80">
        Emitido em {formatDate(card.dataEmissao)}
      </p>
    </Card>
  );
}
