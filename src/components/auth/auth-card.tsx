import type { ReactNode } from 'react';

interface AuthCardProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function AuthCard({ title, description, children }: AuthCardProps) {
  return (
    <section className="w-full max-w-md rounded-2xl border-2 border-areia bg-linho p-6 shadow-md sm:p-8">
      <div className="mb-6 text-center">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-ocre">
          Cafeteria
        </p>
        <h1 className="font-serif text-3xl font-bold text-marinho">{title}</h1>
        <p className="mt-2 text-sm leading-relaxed text-cinza-quente">{description}</p>
      </div>
      {children}
    </section>
  );
}
