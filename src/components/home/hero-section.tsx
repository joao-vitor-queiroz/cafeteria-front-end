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

          {/* ── Coluna Esquerda: Conteúdo & Ação ── */}
          <div className="space-y-6 text-center lg:col-span-7 lg:text-left">

            {/* Título */}
            <h1 className="font-serif text-4xl font-extrabold leading-[1.12] tracking-tight text-[#1E2782] sm:text-5xl lg:text-6xl">
              Peça seu café artesanal favorito agora!
            </h1>

            {/* Subtítulo */}
            <p className="mx-auto max-w-xl font-sans text-base leading-relaxed text-[#6B5A45] sm:text-lg lg:mx-0">
              Grãos especiais de torra fresca, receitas exclusivas e pães artesanais
              feitos para o seu momento. Comece escolhendo o que mais combina com você.
            </p>

            {/* Barra de Busca Pílula */}
            <div className="pt-2">
              <form
                onSubmit={handleSearchSubmit}
                className="mx-auto flex max-w-md items-center rounded-full border-2 border-[#D7B079] bg-white p-1.5 shadow-lg shadow-[#1E2782]/5 transition-all focus-within:border-[#1E5B82] focus-within:ring-3 focus-within:ring-[#1E5B82]/20 lg:mx-0"
              >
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
                  <span className="text-[#D7B079]" aria-hidden="true">|</span>
                </div>

                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="O que deseja saborear hoje?"
                  className="min-w-0 flex-1 bg-transparent px-2 text-xs font-medium text-[#2A1D10] placeholder:text-[#6B5A45]/60 focus:outline-none sm:text-sm"
                />

                <button
                  type="submit"
                  aria-label="Buscar produtos ou iniciar pedido"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#1E5B82] text-white shadow-md transition-all hover:bg-[#1E2782] hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#1E5B82] focus:ring-offset-2"
                >
                  <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </form>
            </div>

            {/* Atalhos Rápidos */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-xs text-[#6B5A45] lg:justify-start">
              <span className="font-semibold text-[#82591E]">Destaques:</span>
              {['Espresso Duplo', 'Cappuccino', 'Croissant', 'Cartão Fidelidade'].map((item) => (
                <Link
                  key={item}
                  href={item === 'Cartão Fidelidade' ? '/cartao-fidelidade' : '/produtos'}
                  className="rounded-full border border-[#D7B079]/70 bg-[#F1E4CC]/60 px-3 py-1 font-medium text-[#2A1D10] transition-colors hover:border-[#1E5B82] hover:bg-[#F1E4CC]"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* ── Coluna Direita: SVG 3D Xícara de Café ── */}
          <div className="relative flex items-center justify-center lg:col-span-5">
            <div className="relative flex w-full items-center justify-center">
              {/*
                SVG baseado no modelo 3D fornecido pelo usuário (xicara_cafe_3d.svg).
                Adaptado para JSX: atributos em camelCase, animação via classe CSS global .hero-steam.
                Paleta ajustada para o design system onde possível (círculo de fundo usa tons ocre/areia).
              */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-full max-w-[320px] sm:max-w-[420px] drop-shadow-xl"
                viewBox="0 0 680 540"
                role="img"
                aria-labelledby="cafe-title cafe-desc"
              >
                <title id="cafe-title">Xícara de café em 3D</title>
                <desc id="cafe-desc">
                  Xícara branca com café e latte art sobre pires, com grãos de café e vapor.
                </desc>

                <defs>
                  {/* Círculo de fundo — degradê ocre/areia do design system */}
                  <linearGradient id="ds-bg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#D7B079" />
                    <stop offset="1" stopColor="#82591E" />
                  </linearGradient>

                  {/* Corpo da xícara — porcelana branca com volume */}
                  <linearGradient id="ds-body" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#ffffff" />
                    <stop offset="0.5" stopColor="#eeeff2" />
                    <stop offset="1" stopColor="#b9bdc8" />
                  </linearGradient>

                  {/* Pires — porcelana branca */}
                  <linearGradient id="ds-saucer" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#ffffff" />
                    <stop offset="0.6" stopColor="#e6e7ec" />
                    <stop offset="1" stopColor="#a9adb8" />
                  </linearGradient>

                  {/* Lateral do pires */}
                  <linearGradient id="ds-saucerSide" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#d8d9df" />
                    <stop offset="1" stopColor="#8f93a0" />
                  </linearGradient>

                  {/* Crema do café — tons quentes */}
                  <radialGradient id="ds-coffee" cx="0.4" cy="0.35" r="0.8">
                    <stop offset="0" stopColor="#e4aa70" />
                    <stop offset="0.6" stopColor="#b9743a" />
                    <stop offset="1" stopColor="#6e3a18" />
                  </radialGradient>

                  {/* Asa da xícara */}
                  <linearGradient id="ds-handle" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#ffffff" />
                    <stop offset="1" stopColor="#b4b8c4" />
                  </linearGradient>
                </defs>

                {/* ── Círculo de fundo (halo) ── */}
                <circle cx="340" cy="270" r="235" fill="url(#ds-bg)" />

                {/* ── Vapor animado ── */}
                <g className="hero-steam">
                  <path
                    d="M270 150 C250 120 290 105 270 70"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="7"
                    strokeLinecap="round"
                    opacity="0.35"
                  />
                  <path
                    d="M345 140 C320 105 370 90 345 50"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="8"
                    strokeLinecap="round"
                    opacity="0.4"
                  />
                  <path
                    d="M420 150 C400 120 440 105 420 75"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="7"
                    strokeLinecap="round"
                    opacity="0.3"
                  />
                </g>

                {/* ── Sombra no chão ── */}
                <ellipse cx="345" cy="420" rx="215" ry="42" fill="#5a2f10" opacity="0.35" />

                {/* ── Lateral do pires ── */}
                <path
                  d="M130 385 C130 415 220 445 340 445 C460 445 550 415 550 385 L550 375 L130 375 Z"
                  fill="url(#ds-saucerSide)"
                />

                {/* ── Pires (face superior) ── */}
                <ellipse cx="340" cy="375" rx="210" ry="58" fill="url(#ds-saucer)" />
                <ellipse
                  cx="340"
                  cy="378"
                  rx="165"
                  ry="42"
                  fill="#f4f4f7"
                  stroke="#c9ccd6"
                  strokeWidth="2"
                />
                {/* Depressão central do pires */}
                <ellipse cx="345" cy="382" rx="120" ry="27" fill="#d3d5de" />

                {/* ── Asa da xícara ── */}
                {/* Espessura externa */}
                <path
                  d="M455 262 C545 240 565 335 480 345"
                  fill="none"
                  stroke="#b4b8c4"
                  strokeWidth="22"
                  strokeLinecap="round"
                />
                {/* Face principal */}
                <path
                  d="M455 262 C545 240 565 335 480 345"
                  fill="none"
                  stroke="url(#ds-handle)"
                  strokeWidth="18"
                  strokeLinecap="round"
                />
                {/* Brilho especular */}
                <path
                  d="M470 258 C528 248 545 305 485 330"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="4"
                  strokeLinecap="round"
                  opacity="0.8"
                />

                {/* ── Sombra da xícara sobre o pires ── */}
                <ellipse cx="350" cy="388" rx="110" ry="20" fill="#6d4a30" opacity="0.4" />

                {/* ── Corpo da xícara ── */}
                <path
                  d="M215 245 C215 320 262 372 340 376 C418 372 465 320 465 245 Z"
                  fill="url(#ds-body)"
                />
                {/* Brilho especular lateral esquerdo */}
                <path
                  d="M232 270 C236 318 262 350 292 362"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="10"
                  strokeLinecap="round"
                  opacity="0.85"
                />
                {/* Sombra volumétrica lado direito */}
                <path
                  d="M440 275 C436 322 412 352 380 366"
                  fill="none"
                  stroke="#9a9eac"
                  strokeWidth="12"
                  strokeLinecap="round"
                  opacity="0.35"
                />

                {/* ── Borda superior (rim) ── */}
                <ellipse
                  cx="340"
                  cy="245"
                  rx="126"
                  ry="38"
                  fill="#fbfbfd"
                  stroke="#d2d5de"
                  strokeWidth="2"
                />
                {/* Parede interna */}
                <ellipse cx="340" cy="247" rx="112" ry="30" fill="#c9cbd4" />

                {/* ── Superfície do café (crema) ── */}
                <ellipse cx="340" cy="249" rx="108" ry="28" fill="url(#ds-coffee)" />

                {/* ── Latte Art — coração com roseta ── */}
                {/* Halo de fundo do latte art */}
                <ellipse cx="340" cy="252" rx="64" ry="16" fill="#f1dcba" opacity="0.95" />

                {/* Coração externo */}
                <path
                  d="M340 270 C296 256 302 230 324 230 C333 230 340 236 340 241 C340 236 347 230 356 230 C378 230 384 256 340 270 Z"
                  fill="#fff4e0"
                />
                {/* Coração interno */}
                <path
                  d="M340 262 C312 253 316 238 328 238 C334 238 340 243 340 246 C340 243 346 238 352 238 C364 238 368 253 340 262 Z"
                  fill="#e7c898"
                />
                {/* Haste central do latte art */}
                <path
                  d="M340 244 L340 268"
                  stroke="#a8693a"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                {/* Brilho especular superior do café */}
                <ellipse cx="392" cy="236" rx="22" ry="5" fill="#ffffff" opacity="0.3" />

                {/* ── Grãos de Café no Pires ── */}
                {/* Grão esquerdo */}
                <g transform="translate(230 402) rotate(-18)">
                  <ellipse rx="18" ry="11" fill="#2a140a" transform="translate(3 4)" opacity="0.5" />
                  <ellipse rx="18" ry="11" fill="#5a3017" />
                  <ellipse rx="10" ry="4" cy="-4" fill="#8a5a34" opacity="0.7" />
                  <path
                    d="M-16 0 C-6 -5 6 5 16 0"
                    fill="none"
                    stroke="#1e0f07"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </g>

                {/* Grão central */}
                <g transform="translate(272 418) rotate(24)">
                  <ellipse rx="17" ry="10" fill="#2a140a" transform="translate(3 4)" opacity="0.5" />
                  <ellipse rx="17" ry="10" fill="#5a3017" />
                  <ellipse rx="9" ry="4" cy="-4" fill="#8a5a34" opacity="0.7" />
                  <path
                    d="M-15 0 C-5 -5 5 5 15 0"
                    fill="none"
                    stroke="#1e0f07"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </g>

                {/* Grão direito */}
                <g transform="translate(470 408) rotate(10)">
                  <ellipse rx="18" ry="11" fill="#2a140a" transform="translate(3 4)" opacity="0.5" />
                  <ellipse rx="18" ry="11" fill="#5a3017" />
                  <ellipse rx="10" ry="4" cy="-4" fill="#8a5a34" opacity="0.7" />
                  <path
                    d="M-16 0 C-6 -5 6 5 16 0"
                    fill="none"
                    stroke="#1e0f07"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </g>
              </svg>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
