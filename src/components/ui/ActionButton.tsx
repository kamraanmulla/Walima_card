import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react';

type Variant = 'gold' | 'emerald' | 'outline-gold' | 'outline-emerald';

const VARIANT_CLASSES: Record<Variant, string> = {
  gold:
    'gold-foil-surface text-emerald-dark border border-gold-champagne/80 shadow-[0_6px_20px_rgba(2,44,36,0.4)] hover:brightness-105 active:scale-[0.98]',
  emerald:
    'bg-emerald-deep text-ivory-warm border border-gold-champagne/55 shadow-[0_6px_18px_rgba(2,44,36,0.28)] hover:bg-emerald-royal active:scale-[0.98]',
  'outline-gold':
    'bg-emerald-dark/40 text-gold-champagne border border-gold-champagne/55 hover:bg-gold-champagne/15 hover:border-gold-champagne active:scale-[0.98]',
  'outline-emerald':
    'bg-transparent text-emerald-deep border border-emerald-deep/40 hover:bg-emerald-deep/10 hover:border-emerald-deep/70 active:scale-[0.98]',
};

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 rounded-sm px-5 py-2.5 font-display text-[11px] font-medium uppercase tracking-[0.2em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-dark disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  children: ReactNode;
}

export function ActionButton({
  variant = 'gold',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={rest.type ?? 'button'}
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  children: ReactNode;
}

export function ActionLinkButton({
  variant = 'emerald',
  className = '',
  children,
  ...rest
}: LinkButtonProps) {
  return (
    <a
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
}
