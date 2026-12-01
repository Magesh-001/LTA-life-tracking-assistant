import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'accent';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      className = '',
      disabled,
      ...props
    },
    ref
  ) => {
    const baseClasses =
      'inline-flex items-center justify-center font-medium font-body transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none active:scale-[0.98]';

    const variantClasses = {
      primary:
        'bg-brand-primary text-white hover:bg-[#6441E6] shadow-sm hover:shadow-lta-soft',
      secondary:
        'bg-light-primary-container text-light-on-primary-container hover:bg-[#EAE0FF]',
      outline:
        'bg-white border border-[#E2E0F6] text-brand-text hover:bg-brand-surface hover:border-brand-primary',
      ghost:
        'bg-transparent text-brand-text hover:bg-brand-surface hover:text-brand-primary',
      danger:
        'bg-error-container text-error hover:bg-[#FFDFDC]',
      accent:
        'bg-brand-secondary text-brand-text hover:bg-brand-accent',
    };

    const sizeClasses = {
      sm: 'text-xs px-3 py-1.5 rounded-md gap-1.5 h-8',
      md: 'text-sm px-4 py-2 rounded-lg gap-2 h-10',
      lg: 'text-base px-5 py-2.5 rounded-lg gap-2.5 h-12',
      icon: 'p-2 rounded-lg w-10 h-10 justify-center',
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
        {...props}
      >
        {isLoading ? (
          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
        ) : (
          leftIcon
        )}
        {children}
        {!isLoading && rightIcon}
      </button>
    );
  }
);

Button.displayName = 'Button';
