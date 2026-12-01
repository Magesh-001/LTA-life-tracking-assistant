import React from 'react';

export interface BadgeProps {
  children?: React.ReactNode;
  variant?: 'primary' | 'success' | 'warning' | 'error' | 'neutral' | 'lavender';
  size?: 'sm' | 'md';
  dot?: boolean;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  dot = false,
  className = '',
}) => {
  const variantStyles = {
    primary: 'bg-light-primary-container text-light-on-primary-container border-light-outline-variant',
    success: 'bg-success-container text-on-success-container border-green-200',
    warning: 'bg-warning-container text-on-warning-container border-amber-200',
    error: 'bg-error-container text-error border-red-200',
    neutral: 'bg-brand-surface text-brand-text-secondary border-light-outline-variant',
    lavender: 'bg-[#F1EFFF] text-brand-primary border-brand-accent/40',
  };

  const dotColors = {
    primary: 'bg-brand-primary',
    success: 'bg-success',
    warning: 'bg-warning',
    error: 'bg-error',
    neutral: 'bg-slate-400',
    lavender: 'bg-brand-secondary',
  };

  const sizeStyles = {
    sm: 'text-[11px] px-2 py-0.5 rounded-full gap-1 font-medium',
    md: 'text-xs px-2.5 py-1 rounded-full gap-1.5 font-medium',
  };

  return (
    <span
      className={`inline-flex items-center border ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {dot && (
        <span
          className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotColors[variant]}`}
        />
      )}
      {children}
    </span>
  );
};
