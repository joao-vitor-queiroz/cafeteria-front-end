'use client';

import React, { ReactNode, useState } from 'react';
import Link from 'next/link';
import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { authService } from '@/services/auth.service';
import { AUTH_SESSION_QUERY_KEY, useLogout } from '@/hooks/use-auth';
import { useAuthStore } from '@/stores/use-auth-store';
import { Button } from '@/components/ui/button';

export interface NavbarProps {
  logoText?: string;
  actions?: ReactNode;
  navLinks?: { label: string; href: string }[];
}

/**
 * Componente coringa Navbar.
 * Referência do PDF (design-system1/paleta.pdf):
 * "Marinho #1E2782 - Cabeçalho e total"
 * Tipografia: Fraunces para títulos/logo e DM Sans para menu.
 */
export function Navbar({
  logoText = 'Cafeteria',
  actions,
 navLinks = [
    { label: 'Início', href: '/' },
    { label: 'Produtos', href: '/produtos' },
    { label: 'Pedidos', href: '/pedidos' },
    { label: 'Ingredientes', href: '/ingredientes' },
    { label: 'Clientes', href: '/clientes' },
    { label: 'Cartão Fidelidade', href: '/cartao-fidelidade' },
  ],
}: NavbarProps) {
  // Controla o menu hambúrguer (telas menores que lg)
  const [menuOpen, setMenuOpen] = useState(false);
  const session = useQuery({
    queryKey: AUTH_SESSION_QUERY_KEY,
    queryFn: authService.getSession,
  });
  const user = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);
  const clearUser = useAuthStore((state) => state.clearUser);
  const logout = useLogout();

  useEffect(() => {
    if (!session.data) return;
    if (session.data.authenticated && session.data.user) {
      setUser(session.data.user);
    } else {
      clearUser();
    }
  }, [session.data, setUser, clearUser]);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#1E2782] text-[#FBF5EA] shadow-md border-b border-[#1E2782]/40">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand / Logo — ícone de casa + nome da cafeteria + separador dourado */}
        <Link
          href="/"
          className="flex items-center gap-2 rounded-md px-1 transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#D7B079]"
          aria-label="Ir para a página inicial da Cafeteria"
        >
          {/* Ícone de casa (mesma casa do hero, colorida para o fundo marinho) */}
          <svg
            className="h-6 w-6 text-[#D7B079]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>

          {/* Nome da cafeteria em Fraunces */}
          <span className="font-serif text-xl font-bold uppercase tracking-wider text-[#FBF5EA] sm:text-2xl">
            {logoText}
          </span>

          {/* Separador dourado decorativo */}
          <span className="hidden text-[#D7B079] sm:inline" aria-hidden="true">|</span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#FBF5EA]/85 hover:text-[#D7B079] transition-colors focus:outline-none focus:ring-1 focus:ring-[#D7B079] rounded px-2 py-1"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* Custom Actions (ex: Botões, Carrinho, Login) */}
          {actions}

          {session.isPending ? (
            <span className="hidden text-xs text-[#FBF5EA]/80 sm:inline" role="status">
              Verificando sessão...
            </span>
          ) : session.isError ? (
            <span className="hidden text-xs text-[#FBF5EA] sm:inline" role="status">
              Sessão indisponível
            </span>
          ) : user ? (
            <div className="flex items-center gap-2">
              <span className="hidden max-w-32 truncate text-sm text-[#FBF5EA] sm:inline" title={user.name}>
                Olá, {user.name}
              </span>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="border-white bg-transparent text-white hover:bg-white/10"
                isLoading={logout.isPending}
                onClick={() => logout.mutate()}
              >
                Sair
              </Button>
            </div>
          ) : (
            <Link href="/login">
              <Button
                variant="secondary"
                size="sm"
                className="border-white bg-transparent text-white hover:bg-white/10"
              >
                Entrar
              </Button>
            </Link>
          )}

          {/* Botão do menu para telas pequenas */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            className="lg:hidden rounded-md p-2 text-[#FBF5EA] hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[#D7B079]"
          >
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {logout.error && (
        <p role="alert" className="bg-[#823B1E] px-4 py-2 text-center text-xs text-white">
          {logout.error.message}
        </p>
      )}

      {/* Menu em lista para telas pequenas */}
      {menuOpen && (
        <nav className="lg:hidden border-t border-white/10 px-4 py-3 sm:px-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block rounded px-2 py-2.5 text-sm font-medium text-[#FBF5EA]/90 hover:bg-white/10 hover:text-[#D7B079]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
