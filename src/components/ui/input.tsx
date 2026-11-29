import React, { InputHTMLAttributes, ReactNode, useId } from 'react';
import { ErrorMessage } from './error-message';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  containerClassName?: string;
}

/**
 * Componente Input Coringa baseado no Design System (design-system1/paleta.pdf).
 * - Superfície: Papel (#FBF5EA)
 * - Bordas normais: Areia (#D7B079)
 * - Foco ativo: Petróleo (#1E5B82)
 * - Estado de erro: Terracota (#823B1E)
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
      id,
      disabled,
      required,
      className = '',
      containerClassName = '',
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id || generatedId;
    const errorId = error ? `${inputId}-error` : undefined;
    const helperId = helperText ? `${inputId}-helper` : undefined;

    return (
      <div className={`w-full ${containerClassName}`}>
        {label && (
          <label
            htmlFor={inputId}
            className="mb-1.5 block text-sm font-semibold text-[#2A1D10]"
          >
            {label}
            {required && <span className="ml-1 text-[#823B1E]">*</span>}
          </label>
        )}

        <div className="relative flex items-center">
          {leftIcon && (
            <div className="pointer-events-none absolute left-3.5 flex items-center text-[#6B5A45]">
              {leftIcon}
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            required={required}
            aria-invalid={Boolean(error)}
            aria-describedby={errorId || helperId}
            className={`w-full rounded-lg border-2 bg-[#FBF5EA] text-sm text-[#2A1D10] transition-colors placeholder:text-[#6B5A45]/60 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 ${
              leftIcon ? 'pl-10' : 'pl-4'
            } ${rightIcon ? 'pr-10' : 'pr-4'} py-2.5 ${
              error
                ? 'border-[#823B1E] focus:border-[#823B1E] focus:ring-2 focus:ring-[#823B1E]/20'
                : 'border-[#D7B079] focus:border-[#1E5B82] focus:ring-2 focus:ring-[#1E5B82]/20'
            } ${className}`}
            {...props}
          />

          {rightIcon && (
            <div className="absolute right-3.5 flex items-center text-[#6B5A45]">
              {rightIcon}
            </div>
          )}
        </div>

        {error ? (
          <ErrorMessage id={errorId} message={error} />
        ) : helperText ? (
          <p id={helperId} className="mt-1 text-xs text-[#6B5A45]">
            {helperText}
          </p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';
