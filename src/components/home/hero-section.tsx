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
            {/* Tag / Etiqueta Superior */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D7B079] bg-[#F1E4CC]/90 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#82591E]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1E5B82]" />
              Torrefação Própria & Grãos Selecionados
            </div>

            {/* Título Principal de Impacto */}
            <h1 className="font-serif text-4xl font-extrabold leading-[1.12] tracking-tight text-[#1E2782] sm:text-5xl lg:text-6xl">
              Peça seu café artesanal favorito agora!
            </h1>

            {/* Descrição / Subtítulo */}
            <p className="mx-auto max-w-xl font-sans text-base leading-relaxed text-[#6B5A45] sm:text-lg lg:mx-0">
              Grãos especiais de torra fresca, receitas exclusivas e pães artesanais
              feitos para o seu momento. Comece escolhendo o que mais combina com você.
            </p>

            {/* Barra de Ação Rápida no Estilo Pílula (Inspirada na Referência) */}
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

          {/* Coluna Direita: Ilustração Isométrica Estilizada da Cafeteria */}
          <div className="relative flex items-center justify-center lg:col-span-5">
            {/* Efeito de iluminação suave de fundo */}
            <div className="absolute -inset-4 rounded-3xl bg-radial from-[#D7B079]/25 via-transparent to-transparent blur-2xl" />

            {/* Ilustração Isométrica Vetorial com a Paleta Oficial */}
            <div className="relative w-full max-w-md transform transition-transform hover:scale-[1.02]">
              <svg
                viewBox="0 0 500 450"
                className="w-full drop-shadow-xl"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Sombra da base no chão */}
                <ellipse cx="250" cy="390" rx="190" ry="40" fill="#2A1D10" fillOpacity="0.08" />

                {/* Base / Calçada da Cafeteria */}
                <path
                  d="M100 340 L250 410 L400 340 L250 270 Z"
                  fill="#F1E4CC"
                  stroke="#D7B079"
                  strokeWidth="3"
                />

                {/* Banquinho na calçada (como na referência) */}
                <g id="banco-calcada">
                  {/* Pés do banco */}
                  <line x1="160" y1="345" x2="160" y2="365" stroke="#6B5A45" strokeWidth="3" />
                  <line x1="195" y1="360" x2="195" y2="380" stroke="#6B5A45" strokeWidth="3" />
                  <line x1="215" y1="350" x2="215" y2="370" stroke="#6B5A45" strokeWidth="3" />
                  {/* Assento de ripas de madeira */}
                  <polygon points="150,345 205,370 220,362 165,337" fill="#82591E" />
                  {/* Encosto do banco */}
                  <polygon points="150,332 205,357 205,362 150,337" fill="#D7B079" />
                </g>

                {/* Estrutura Principal da Cafeteria (Paredes) */}
                {/* Parede Esquerda */}
                <path
                  d="M170 170 L170 310 L260 355 L260 215 Z"
                  fill="#FBF5EA"
                  stroke="#D7B079"
                  strokeWidth="2.5"
                />
                {/* Parede Direita */}
                <path
                  d="M260 215 L260 355 L350 310 L350 170 Z"
                  fill="#F1E4CC"
                  stroke="#D7B079"
                  strokeWidth="2.5"
                />
                {/* Teto Plano Isométrico */}
                <path
                  d="M170 170 L260 215 L350 170 L260 125 Z"
                  fill="#FFFFFF"
                  stroke="#D7B079"
                  strokeWidth="2.5"
                />

                {/* Janela em Arco Iluminada (Parede Esquerda) */}
                <path
                  d="M190 220 Q215 190 240 220 L240 280 L190 255 Z"
                  fill="#1E5B82"
                  stroke="#1E2782"
                  strokeWidth="2.5"
                />
                {/* Divisória da Janela em Arco */}
                <path d="M215 205 L215 268" stroke="#D7B079" strokeWidth="1.5" />
                <path d="M190 238 L240 238" stroke="#D7B079" strokeWidth="1.5" />

                {/* Porta de Entrada (Parede Direita) */}
                <polygon points="280,245 330,220 330,300 280,325" fill="#1E2782" />
                {/* Maçaneta dourada */}
                <circle cx="290" cy="285" r="2.5" fill="#D7B079" />

                {/* Toldo Listrado Curvo (Terracota & Linho) */}
                <g id="toldo">
                  {/* Faixas do toldo */}
                  <path d="M260 200 L345 158 L355 170 L270 212 Z" fill="#823B1E" />
                  <path d="M270 212 L355 170 L350 182 L265 224 Z" fill="#F1E4CC" />
                  <path d="M265 224 L350 182 L345 194 L260 236 Z" fill="#823B1E" />
                </g>

                {/* Letreiro da Fachada no Toldo */}
                <rect
                  x="265"
                  y="160"
                  width="70"
                  height="22"
                  rx="4"
                  transform="rotate(-15 265 160)"
                  fill="#1E2782"
                  stroke="#D7B079"
                  strokeWidth="1.5"
                />
                <text
                  x="272"
                  y="175"
                  transform="rotate(-15 272 175)"
                  fill="#FBF5EA"
                  fontFamily="Fraunces, serif"
                  fontWeight="bold"
                  fontSize="10"
                  letterSpacing="0.5"
                >
                  CAFETERIA
                </text>

                {/* Moeda / Selo de Fidelidade Flutuante (como na referência) */}
                <g id="moeda-fidelidade" className="animate-bounce" style={{ animationDuration: '3s' }}>
                  <circle cx="380" cy="330" r="28" fill="#D7B079" stroke="#82591E" strokeWidth="2.5" />
                  <circle cx="380" cy="330" r="23" fill="#F1E4CC" stroke="#D7B079" strokeWidth="1.5" />
                  <text
                    x="374"
                    y="337"
                    fill="#82591E"
                    fontFamily="DM Sans, sans-serif"
                    fontWeight="800"
                    fontSize="18"
                  >
                    ★
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
