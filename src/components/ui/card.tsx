import React, { HTMLAttributes, forwardRef } from 'react';

export type CardVariant = 'default' | 'paper' | 'white' | 'marinho' | 'outline';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  interactive?: boolean;
}

/**
 * Componente Card Modular baseado no Design System (design-system1/paleta.pdf).
 * - default: Fundo Linho (#F1E4CC) com borda Areia (#D7B079)
 * - paper: Fundo Papel (#FBF5EA) com borda Areia (#D7B079)
 * - marinho: Fundo Marinho (#1E2782) para totais e destaques
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ variant = 'default', interactive = false, className = '', children, ...props }, ref) => {
    const variantStyles: Record<CardVariant, string> = {
      default: 'bg-[#F1E4CC] border-2 border-[#D7B079] text-[#2A1D10]',
      paper: 'bg-[#FBF5EA] border-2 border-[#D7B079] text-[#2A1D10]',
      white: 'bg-white border-2 border-[#D7B079] text-[#2A1D10]',
      marinho: 'bg-[#1E2782] text-[#FBF5EA] border-2 border-[#1E2782]',
      outline: 'bg-transparent border-2 border-[#D7B079] text-[#2A1D10]',
    };

    const interactiveStyle = interactive
      ? 'transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer'
      : '';

    return (
      <div
        ref={ref}
        className={`rounded-2xl p-6 shadow-xs ${variantStyles[variant]} ${interactiveStyle} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }
);
Card.displayName = 'Card';

export const CardHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className = '', children, ...props }, ref) => {
    return (
      <div ref={ref} className={`mb-4 flex flex-col space-y-1.5 ${className}`} {...props}>
        {children}
      </div>
    );
  }
);
CardHeader.displayName = 'CardHeader';

export const CardTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className = '', children, ...props }, ref) => {
    return (
      <h3
        ref={ref}
        className={`font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#1E2782] ${className}`}
        {...props}
      >
        {children}
      </h3>
    );
  }
);
CardTitle.displayName = 'CardTitle';

export const CardDescription = forwardRef<
  HTMLParagraphElement,
  HTMLAttributes<HTMLParagraphElement>
>(({ className = '', children, ...props }, ref) => {
  return (
    <p ref={ref} className={`text-sm text-[#6B5A45] leading-relaxed ${className}`} {...props}>
      {children}
    </p>
  );
});
CardDescription.displayName = 'CardDescription';

export const CardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className = '', children, ...props }, ref) => {
    return (
      <div ref={ref} className={`space-y-4 ${className}`} {...props}>
        {children}
      </div>
    );
  }
);
CardContent.displayName = 'CardContent';

export const CardFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className = '', children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`mt-6 flex items-center justify-between gap-3 border-t border-[#D7B079]/40 pt-4 ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }
);
CardFooter.displayName = 'CardFooter';
