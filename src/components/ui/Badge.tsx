import React from 'react';
import { clsx } from 'clsx';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'accent' | 'moss' | 'blue' | 'emerald' | 'outline';
  className?: string;
  size?: 'sm' | 'md';
}

export function Badge({ children, variant = 'default', className, size = 'sm' }: BadgeProps) {
  const sizeClasses = size === 'sm' ? 'text-[11px] px-2.5 py-0.5' : 'text-xs px-3 py-1';

  const variantClasses = {
    default: 'bg-[#F1F5F9] dark:bg-white/10 text-[var(--text-primary)] border border-[var(--line)] font-semibold',
    accent: 'bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--accent)]/35 font-bold',
    moss: 'bg-[var(--accent)]/10 dark:bg-[var(--accent)]/20 text-[var(--text-primary)] border border-[#4a0606]/30 font-bold',
    blue: 'bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--accent)]/35 font-bold',
    emerald: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-bold',
    outline: 'bg-transparent text-[var(--text-primary)] text-[var(--text-secondary)] border border-[var(--line)] dark:border-white/15 font-semibold',
  }[variant];

  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider font-medium select-none',
        sizeClasses,
        variantClasses,
        className
      )}
    >
      {children}
    </span>
  );
}
