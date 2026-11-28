'use client';

import { ChangeEvent, FormEvent, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLogin } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { ErrorMessage } from '@/components/ui/error-message';

interface LoginFormData {
  identifier: string;
  password: string;
}

export function LoginForm() {
  const router = useRouter();
  const login = useLogin();
  const [user, setUser] = useState<LoginFormData>({ identifier: '', password: '' });

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setUser({ ...user, [event.target.name]: event.target.value });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    login.mutate(user, {
      onSuccess: () => {
        router.replace('/');
        router.refresh();
      },
    });
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="identifier" className="mb-1.5 block text-sm font-semibold text-tinta">
          Nome de usuário (nome informado no cadastro)
        </label>
        <input
          id="identifier"
          name="identifier"
          type="text"
          autoCapitalize="words"
          placeholder="Seu nome"
          autoComplete="username"
          required
          value={user.identifier}
          onChange={handleChange}
          className="w-full rounded-lg border-2 border-areia bg-papel px-4 py-3 text-sm text-tinta outline-none transition focus:border-petroleo focus:ring-2 focus:ring-petroleo/30"
        />
      </div>

      <div>
        <label htmlFor="password" className="mb-1.5 block text-sm font-semibold text-tinta">
          Senha
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          value={user.password}
          onChange={handleChange}
          className="w-full rounded-lg border-2 border-areia bg-papel px-4 py-3 text-sm text-tinta outline-none transition focus:border-petroleo focus:ring-2 focus:ring-petroleo/30"
        />
      </div>

      {login.error && <ErrorMessage message={login.error.message} />}

      <Button type="submit" className="w-full" isLoading={login.isPending}>
        Entrar
      </Button>

      <div className="flex flex-col items-center gap-2 text-sm">
        <Link href="/recuperar-senha" className="font-semibold text-petroleo hover:underline focus:outline-none focus:ring-2 focus:ring-petroleo">
          Esqueci minha senha
        </Link>
        <p className="text-cinza-quente">
          Ainda não tem conta?{' '}
          <Link href="/cadastro" className="font-semibold text-petroleo hover:underline focus:outline-none focus:ring-2 focus:ring-petroleo">
            Cadastre-se
          </Link>
        </p>
      </div>
    </form>
  );
}
