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

      {/* Caixa do Diálogo */}
      <div
        className={`relative w-full ${sizeStyles[size]} rounded-2xl border-2 border-[#D7B079] bg-[#FBF5EA] text-[#2A1D10] p-6 sm:p-8 shadow-2xl transition-all animate-in zoom-in-95 duration-200`}
      >
        {/* Botão de Fechar no topo */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar modal"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-[#6B5A45] hover:bg-[#F1E4CC] hover:text-[#2A1D10] transition-colors focus:outline-none focus:ring-2 focus:ring-[#1E5B82]"
        >
          <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
          </svg>
        </button>

        {/* Cabeçalho */}
        {(title || description) && (
          <div className="mb-5 pr-8">
            {title && (
              <h2
                id={titleId}
                className="font-serif text-2xl font-bold tracking-tight text-[#1E2782]"
              >
                {title}
              </h2>
            )}
            {description && (
              <p id={descId} className="mt-1.5 text-sm text-[#6B5A45] leading-relaxed">
                {description}
              </p>
            )}
          </div>
        )}

        {/* Conteúdo */}
        <div className="text-sm text-[#2A1D10] leading-relaxed">{children}</div>

        {/* Rodapé / Ações */}
        {footer && (
          <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[#D7B079]/40 pt-4">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
