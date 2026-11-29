'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export function HeroSection() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/produtos?q=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      router.push('/produtos');
    }
  }

  return (
    <section className="relative overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Coluna Esquerda: Conteúdo & Ação */}
          <div className="space-y-6 text-center lg:col-span-7 lg:text-left">
            {/* Título Principal de Impacto */}
            <h1 className="font-serif text-4xl font-extrabold leading-[1.12] tracking-tight text-[#1E2782] sm:text-5xl lg:text-6xl">
              Peça seu café artesanal favorito agora!
            </h1>

            {/* Descrição / Subtítulo */}
            <p className="mx-auto max-w-xl font-sans text-base leading-relaxed text-[#6B5A45] sm:text-lg lg:mx-0">
              Grãos especiais de torra fresca, receitas exclusivas e pães artesanais
              feitos para o seu momento. Comece escolhendo o que mais combina com você.
            </p>

            {/* Barra de Ação Rápida no Estilo Pílula */}
            <div className="pt-2">
              <form
                onSubmit={handleSearchSubmit}
                className="mx-auto flex max-w-md items-center rounded-full border-2 border-[#D7B079] bg-white p-1.5 shadow-lg shadow-[#1E2782]/5 transition-all focus-within:border-[#1E5B82] focus-within:ring-3 focus-within:ring-[#1E5B82]/20 lg:mx-0"
              >
                {/* Prefixo com Ícone e Marca */}
                <div className="flex shrink-0 items-center gap-2 pl-3.5 pr-2">
                  <svg
                    className="h-5 w-5 text-[#823B1E]"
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
                  <span className="font-serif text-xs font-bold uppercase tracking-wider text-[#1E2782] sm:text-sm">
                    Cafeteria
                  </span>
                  <span className="text-[#D7B079]" aria-hidden="true">
                    |
                  </span>
                </div>

                {/* Input de Busca */}
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="O que deseja saborear hoje?"
                  className="min-w-0 flex-1 bg-transparent px-2 text-xs font-medium text-[#2A1D10] placeholder:text-[#6B5A45]/60 focus:outline-none sm:text-sm"
                />

                {/* Botão Circular de Ação Rápida */}
                <button
                  type="submit"
                  aria-label="Buscar produtos ou iniciar pedido"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#1E5B82] text-white shadow-md transition-all hover:bg-[#1E2782] hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#1E5B82] focus:ring-offset-2"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </form>
            </div>

            {/* Atalhos Rápidos da Cafeteria */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-xs text-[#6B5A45] lg:justify-start">
              <span className="font-semibold text-[#82591E]">Destaques:</span>
              {['Espresso Duplo', 'Cappuccino', 'Croissant', 'Cartão Fidelidade'].map(
                (item) => (
                  <Link
                    key={item}
                    href={item === 'Cartão Fidelidade' ? '/cartao-fidelidade' : '/produtos'}
                    className="rounded-full border border-[#D7B079]/70 bg-[#F1E4CC]/60 px-3 py-1 font-medium text-[#2A1D10] transition-colors hover:border-[#1E5B82] hover:bg-[#F1E4CC]"
                  >
                    {item}
                  </Link>
                )
              )}
            </div>
          </div>

          {/* Coluna Direita: Café Simples e Minimalista */}
          <div className="relative flex items-center justify-center lg:col-span-5">
            {/* Efeito de iluminação suave de fundo */}
            <div className="absolute -inset-4 rounded-3xl bg-radial from-[#D7B079]/20 via-transparent to-transparent blur-2xl" />

            {/* Ilustração Vetorial Limpa de Café */}
            <div className="relative flex w-full items-center justify-center p-4">
              <svg
                viewBox="0 0 320 320"
                className="w-full max-w-[280px] sm:max-w-[340px] drop-shadow-md transition-transform duration-300 hover:scale-105"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Sombra suave no chão */}
                <ellipse cx="160" cy="270" rx="90" ry="16" fill="#2A1D10" fillOpacity="0.07" />

                {/* Pires da xícara */}
                <ellipse cx="160" cy="245" rx="85" ry="14" fill="#F1E4CC" stroke="#D7B079" strokeWidth="3" />
                <ellipse cx="160" cy="243" rx="55" ry="9" fill="#FBF5EA" stroke="#D7B079" strokeWidth="2" />

                {/* Asa da xícara */}
                <path
                  d="M210 160 C245 160, 245 215, 210 215"
                  fill="none"
                  stroke="#1E5B82"
                  strokeWidth="10"
                  strokeLinecap="round"
                />

                {/* Corpo da xícara */}
                <path
                  d="M105 140 C105 230, 215 230, 215 140 Z"
                  fill="#1E5B82"
                  stroke="#1E2782"
                  strokeWidth="3"
                />

                {/* Borda superior da xícara */}
                <ellipse cx="160" cy="140" rx="55" ry="13" fill="#184867" stroke="#1E2782" strokeWidth="3" />

                {/* Café na xícara */}
                <ellipse cx="160" cy="141" rx="47" ry="10" fill="#823B1E" />
                <ellipse cx="160" cy="141" rx="38" ry="7.5" fill="#2A1D10" />

                {/* Crema / Espuma suave */}
                <ellipse cx="152" cy="140" rx="14" ry="3" fill="#D7B079" fillOpacity="0.75" />

                {/* Linhas de vapor minimalistas */}
                <path
                  d="M142 115 C137 95, 147 80, 142 60"
                  stroke="#82591E"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity="0.5"
                />
                <path
                  d="M160 110 C155 85, 165 70, 160 50"
                  stroke="#82591E"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  opacity="0.75"
                />
                <path
                  d="M178 115 C173 95, 183 80, 178 60"
                  stroke="#82591E"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity="0.5"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
