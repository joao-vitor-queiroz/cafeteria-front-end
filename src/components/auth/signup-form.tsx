'use client';

import { ChangeEvent, FormEvent, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSignup } from '@/hooks/use-auth';
import { Button, Input, ErrorMessage } from '@/components/ui';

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
    <form className="space-y-4" onSubmit={handleSubmit}>
      <Input
        id="name"
        name="name"
        type="text"
        label="Nome completo"
        placeholder="Seu nome"
        autoComplete="name"
        required
        value={user.name}
        onChange={handleChange}
      />

      <Input
        id="email"
        name="email"
        type="email"
        label="Email"
        placeholder="seu@email.com"
        autoComplete="email"
        required
        value={user.email}
        onChange={handleChange}
      />

      <Input
        id="password"
        name="password"
        type="password"
        label="Senha"
        placeholder="••••••••"
        autoComplete="new-password"
        required
        value={user.password}
        onChange={handleChange}
      />

      <Input
        id="phone"
        name="phone"
        type="tel"
        label="Telefone"
        placeholder="(00) 00000-0000"
        autoComplete="tel"
        required
        value={user.phone}
        onChange={handleChange}
      />

      <Input
        id="birthDate"
        name="birthDate"
        type="date"
        label="Data de nascimento"
        autoComplete="bday"
        required
        value={user.birthDate}
        onChange={handleChange}
      />

      <Input
        id="address"
        name="address"
        type="text"
        label="Endereço"
        placeholder="Rua, número, bairro"
        autoComplete="street-address"
        required
        value={user.address}
        onChange={handleChange}
      />

      {signup.error && <ErrorMessage message={signup.error.message} />}
      {createdWithoutSession && (
        <p
          role="status"
          className="rounded-lg border border-[#1E5B82]/30 bg-[#FBF5EA] p-3 text-sm text-[#1E5B82]"
        >
          Cadastro realizado com sucesso. Entre com seu email e senha para continuar.
        </p>
      )}

      <Button type="submit" fullWidth isLoading={signup.isPending}>
        Criar conta
      </Button>

      <p className="text-center text-sm text-[#6B5A45]">
        Já tem uma conta?{' '}
        <Link
          href="/login"
          className="font-semibold text-[#1E5B82] hover:underline focus:outline-none focus:ring-2 focus:ring-[#1E5B82]"
        >
          Entrar
        </Link>
      </p>
    </form>
  );
}
