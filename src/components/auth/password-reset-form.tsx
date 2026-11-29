'use client';

import { ChangeEvent, FormEvent, useState } from 'react';
import Link from 'next/link';
import { usePasswordReset } from '@/hooks/use-auth';
import { Button, Input, ErrorMessage } from '@/components/ui';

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
      <Input
        id="email"
        name="email"
        type="email"
        label="Email"
        placeholder="seu@email.com"
        autoComplete="email"
        required
        value={email}
        onChange={handleChange}
      />

      {passwordReset.error && <ErrorMessage message={passwordReset.error.message} />}
      {passwordReset.isSuccess && (
        <p
          role="status"
          className="rounded-lg border border-[#1E5B82]/30 bg-[#FBF5EA] p-3 text-sm leading-relaxed text-[#1E5B82]"
        >
          Se houver uma conta com esse email, enviaremos as instruções de recuperação.
        </p>
      )}

      <Button type="submit" fullWidth isLoading={passwordReset.isPending}>
        Enviar instruções
      </Button>

      <p className="text-center text-sm text-[#6B5A45]">
        Lembrou a senha?{' '}
        <Link
          href="/login"
          className="font-semibold text-[#1E5B82] hover:underline focus:outline-none focus:ring-2 focus:ring-[#1E5B82]"
        >
          Voltar ao login
        </Link>
      </p>
    </form>
  );
}
