'use client';

import React, { ReactNode, useEffect, useId } from 'react';

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  size?: ModalSize;
  closeOnOverlayClick?: boolean;
}

/**
 * Componente Modal / Dialog Coringa baseado no Design System (design-system1/paleta.pdf).
 * - Superfície: Fundo Papel (#FBF5EA) com bordas Areia (#D7B079)
 * - Títulos: Fraunces em Marinho (#1E2782)
 * - Acessibilidade: Fechamento com tecla Esc, bloqueio de scroll no body e ARIA attributes.
 */
export function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  footer,
  size = 'md',
  closeOnOverlayClick = true,
}: ModalProps) {
  const generatedId = useId();
  const titleId = title ? `modal-title-${generatedId}` : undefined;
  const descId = description ? `modal-desc-${generatedId}` : undefined;

  // Fecha o modal ao pressionar a tecla Escape
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    }

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizeStyles: Record<ModalSize, string> = {
    sm: 'max-w-sm',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={descId}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop suave com blur */}
      <div
        className="fixed inset-0 bg-[#2A1D10]/50 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={closeOnOverlayClick ? onClose : undefined}
        aria-hidden="true"
      />

      {/* Caixa do Diálogo com scroll interno protegido e altura máxima segura */}
      <div
        className={`relative w-full ${sizeStyles[size]} max-h-[92vh] flex flex-col rounded-2xl border-2 border-[#D7B079] bg-[#FBF5EA] text-[#2A1D10] shadow-2xl transition-all animate-in zoom-in-95 duration-200 overflow-hidden`}
      >
        {/* Botão de Fechar no topo */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar modal"
          className="absolute right-4 top-4 z-10 rounded-lg p-1.5 text-[#6B5A45] hover:bg-[#F1E4CC] hover:text-[#2A1D10] transition-colors focus:outline-none focus:ring-2 focus:ring-[#1E5B82]"
        >
          <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
          </svg>
        </button>

        {/* Cabeçalho Fixo */}
        {(title || description) && (
          <div className="shrink-0 p-6 pb-4 sm:p-8 sm:pb-4 pr-12 border-b border-[#D7B079]/30">
            {title && (
              <h2
                id={titleId}
                className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#1E2782]"
              >
                {title}
              </h2>
            )}
            {description && (
              <p id={descId} className="mt-1 text-xs sm:text-sm text-[#6B5A45] leading-relaxed">
                {description}
              </p>
            )}
          </div>
        )}

        {/* Conteúdo com Scroll Vertical Interno Fluido */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 text-sm text-[#2A1D10] leading-relaxed">
          {children}
        </div>

        {/* Rodapé / Ações Fixo na Base */}
        {footer && (
          <div className="shrink-0 flex flex-wrap items-center justify-end gap-3 border-t border-[#D7B079]/40 bg-[#F1E4CC]/40 px-6 py-4 sm:px-8">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
