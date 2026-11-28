'use client';

import { ChangeEvent, FormEvent, useState } from 'react';
import Link from 'next/link';
import { usePasswordReset } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { ErrorMessage } from '@/components/ui/error-message';

export function PasswordResetForm() {
  const passwordReset = usePasswordReset();
  const [email, setEmail] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    passwordReset.mutate(email.trim().toLowerCase());
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setEmail(event.target.value);
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-tinta">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={handleChange}
          className="w-full rounded-lg border-2 border-areia bg-papel px-4 py-3 text-sm text-tinta outline-none transition focus:border-petroleo focus:ring-2 focus:ring-petroleo/30"
        />
      </div>

      {passwordReset.error && <ErrorMessage message={passwordReset.error.message} />}
      {passwordReset.isSuccess && (
        <p role="status" className="rounded-lg border border-petroleo/30 bg-papel p-3 text-sm leading-relaxed text-petroleo">
          Se houver uma conta com esse email, enviaremos as instruções de recuperação.
        </p>
      )}

      <Button type="submit" className="w-full" isLoading={passwordReset.isPending}>
        Enviar instruções
      </Button>

      <p className="text-center text-sm text-cinza-quente">
        Lembrou a senha?{' '}
        <Link href="/login" className="font-semibold text-petroleo hover:underline focus:outline-none focus:ring-2 focus:ring-petroleo">
          Voltar ao login
        </Link>
      </p>
    </form>
  );
}
