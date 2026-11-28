'use client';

import { useClients } from '@/hooks/use-clients';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import type { Cliente } from '@/types/client';

function formatBirthDate(date: string): string {
  if (!date) return 'Não informado';

  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) return 'Não informado';

  return new Intl.DateTimeFormat('pt-BR', { timeZone: 'UTC' }).format(parsedDate);
}

function ClientCard({ client }: { client: Cliente }) {
  return (
    <article className="rounded-2xl border-2 border-areia bg-linho p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="truncate font-serif text-xl font-bold text-marinho">
            {client.nome || 'Cliente sem nome'}
          </h2>
          <p className="mt-1 break-all text-sm text-cinza-quente">{client.email || 'Email não informado'}</p>
        </div>
        <span className="rounded-full bg-papel px-3 py-1 text-xs font-semibold text-petroleo">
          ID: {client.idCliente}
        </span>
      </div>

      <dl className="mt-5 grid gap-4 border-t border-areia/70 pt-4 sm:grid-cols-2">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-cinza-quente">
            Telefone
          </dt>
          <dd className="mt-1 break-words text-sm text-tinta">{client.telefone || 'Não informado'}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-cinza-quente">
            Data de nascimento
          </dt>
          <dd className="mt-1 text-sm text-tinta">{formatBirthDate(client.dataNascimento)}</dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-xs font-semibold uppercase tracking-wide text-cinza-quente">
            Endereço
          </dt>
          <dd className="mt-1 break-words text-sm text-tinta">{client.endereco || 'Não informado'}</dd>
        </div>
      </dl>
    </article>
  );
}

export function ClientList() {
  const { data: clients, isLoading, isError, error, refetch } = useClients();

  if (isLoading) {
    return (
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3" aria-label="Carregando clientes">
        {[1, 2, 3].map((item) => (
          <div key={item} className="h-52 animate-pulse rounded-2xl bg-linho" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="space-y-4">
        <Alert variant="error" title="Não foi possível carregar os clientes">
          {error instanceof Error ? error.message : 'Tente novamente em instantes.'}
        </Alert>
        <Button variant="secondary" onClick={() => refetch()}>
          Tentar novamente
        </Button>
      </div>
    );
  }

  if (!clients || clients.length === 0) {
    return <Alert variant="neutral">Ainda não há clientes cadastrados.</Alert>;
  }

  return (
    <div className="space-y-5">
      <p className="text-sm text-cinza-quente">
        {clients.length} {clients.length === 1 ? 'cliente cadastrado' : 'clientes cadastrados'}
      </p>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {clients.map((client) => (
          <ClientCard key={client.id} client={client} />
        ))}
      </div>
    </div>
  );
}
