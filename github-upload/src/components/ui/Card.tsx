import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'surface' | 'white' | 'elevated' | 'interactive';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'surface',
  padding = 'md',
  hoverEffect = false,
  className = '',
  ...props
}) => {
  const variantStyles = {
    surface: 'bg-brand-surface border border-light-outline-variant',
    white: 'bg-white border border-light-outline-variant',
    elevated: 'bg-white border border-light-outline-variant shadow-lta-card',
    interactive:
      'bg-brand-surface border border-light-outline-variant hover:border-brand-primary hover:bg-[#F9F7FE] cursor-pointer transition-all duration-150',
  };

  const paddingStyles = {
    none: 'p-0',
    sm: 'p-3',
    md: 'p-5 sm:p-6',
    lg: 'p-6 sm:p-8',
  };

  const hoverClass = hoverEffect
    ? 'hover:border-brand-primary hover:shadow-lta-soft transition-all duration-150'
    : '';

  return (
    <div
      className={`rounded-xl ${variantStyles[variant]} ${paddingStyles[padding]} ${hoverClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
