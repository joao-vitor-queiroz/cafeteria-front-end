'use client';

import { ChangeEvent, FormEvent, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSignup } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { ErrorMessage } from '@/components/ui/error-message';

interface SignupFormData {
  name: string;
  email: string;
  password: string;
  phone: string;
  birthDate: string;
  address: string;
}

const emptyForm: SignupFormData = {
  name: '',
  email: '',
  password: '',
  phone: '',
  birthDate: '',
  address: '',
};

export function SignupForm() {
  const router = useRouter();
  const signup = useSignup();
  const [createdWithoutSession, setCreatedWithoutSession] = useState(false);
  const [user, setUser] = useState<SignupFormData>(emptyForm);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setUser({ ...user, [event.target.name]: event.target.value });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    signup.mutate(user, {
      onSuccess: (result) => {
        setUser(emptyForm);
        if (result.authenticated) {
          router.replace('/');
          router.refresh();
        } else {
          setCreatedWithoutSession(true);
        }
      },
    });
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-tinta">
          Nome
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          value={user.name}
          onChange={handleChange}
          className="w-full rounded-lg border-2 border-areia bg-papel px-4 py-3 text-sm text-tinta outline-none transition focus:border-petroleo focus:ring-2 focus:ring-petroleo/30"
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-tinta">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="text"
          inputMode="email"
          autoComplete="email"
          required
          value={user.email}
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
          autoComplete="new-password"
          required
          value={user.password}
          onChange={handleChange}
          className="w-full rounded-lg border-2 border-areia bg-papel px-4 py-3 text-sm text-tinta outline-none transition focus:border-petroleo focus:ring-2 focus:ring-petroleo/30"
        />
      </div>

      <div>
        <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-tinta">
          Telefone
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          value={user.phone}
          onChange={handleChange}
          className="w-full rounded-lg border-2 border-areia bg-papel px-4 py-3 text-sm text-tinta outline-none transition focus:border-petroleo focus:ring-2 focus:ring-petroleo/30"
        />
      </div>

      <div>
        <label htmlFor="birthDate" className="mb-1.5 block text-sm font-semibold text-tinta">
          Data de nascimento
        </label>
        <input
          id="birthDate"
          name="birthDate"
          type="date"
          autoComplete="bday"
          required
          value={user.birthDate}
          onChange={handleChange}
          className="w-full rounded-lg border-2 border-areia bg-papel px-4 py-3 text-sm text-tinta outline-none transition focus:border-petroleo focus:ring-2 focus:ring-petroleo/30"
        />
      </div>

      <div>
        <label htmlFor="address" className="mb-1.5 block text-sm font-semibold text-tinta">
          Endereço
        </label>
        <input
          id="address"
          name="address"
          type="text"
          autoComplete="street-address"
          required
          value={user.address}
          onChange={handleChange}
          className="w-full rounded-lg border-2 border-areia bg-papel px-4 py-3 text-sm text-tinta outline-none transition focus:border-petroleo focus:ring-2 focus:ring-petroleo/30"
        />
      </div>

      {signup.error && <ErrorMessage message={signup.error.message} />}
      {createdWithoutSession && (
        <p role="status" className="rounded-lg border border-petroleo/30 bg-papel p-3 text-sm text-petroleo">
          Cadastro realizado. Entre com seu email e senha para continuar.
        </p>
      )}

      <Button type="submit" className="w-full" isLoading={signup.isPending}>
        Criar conta
      </Button>

      <p className="text-center text-sm text-cinza-quente">
        Já tem uma conta?{' '}
        <Link href="/login" className="font-semibold text-petroleo hover:underline focus:outline-none focus:ring-2 focus:ring-petroleo">
          Entrar
        </Link>
      </p>
    </form>
  );
}
