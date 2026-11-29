'use client';

import { ChangeEvent, FormEvent, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLogin } from '@/hooks/use-auth';
import { Button, Input, ErrorMessage } from '@/components/ui';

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
      <Input
        id="identifier"
        name="identifier"
        type="text"
        label="Nome de usuário (nome informado no cadastro)"
        placeholder="Seu nome"
        autoComplete="username"
        autoCapitalize="words"
        required
        value={user.identifier}
        onChange={handleChange}
      />

      <Input
        id="password"
        name="password"
        type="password"
        label="Senha"
        placeholder="••••••••"
        autoComplete="current-password"
        required
        value={user.password}
        onChange={handleChange}
      />

      {login.error && <ErrorMessage message={login.error.message} />}

      <Button type="submit" fullWidth isLoading={login.isPending}>
        Entrar
      </Button>

      <div className="flex flex-col gap-2 text-center text-sm text-[#6B5A45]">
        <Link
          href="/recuperar-senha"
          className="text-xs text-[#1E5B82] hover:underline focus:outline-none focus:ring-2 focus:ring-[#1E5B82]"
        >
          Esqueceu sua senha?
        </Link>
        <p>
          Ainda não tem conta?{' '}
          <Link
            href="/cadastro"
            className="font-semibold text-[#1E5B82] hover:underline focus:outline-none focus:ring-2 focus:ring-[#1E5B82]"
          >
            Cadastre-se
          </Link>
        </p>
      </div>
    </form>
  );
}
