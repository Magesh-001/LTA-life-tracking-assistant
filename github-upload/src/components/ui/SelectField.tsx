import React from 'react';

export interface SelectFieldProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
  options?: { value: string; label: string }[];
}

export const SelectField = React.forwardRef<HTMLSelectElement, SelectFieldProps>(
  (
    {
      label,
      error,
      helperText,
      options,
      children,
      className = '',
      id,
      ...props
    },
    ref
  ) => {
    const generatedId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label
            htmlFor={generatedId}
            className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary"
          >
            {label}
          </label>
        )}
        <div className="relative">
          <select
            id={generatedId}
            ref={ref}
            className={`w-full py-2.5 px-3.5 rounded-lg bg-white border border-light-outline-variant text-sm text-brand-text focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15 focus:outline-none transition-all duration-150 appearance-none cursor-pointer ${
              error ? 'border-error focus:border-error' : ''
            } ${className}`}
            {...props}
          >
            {options
              ? options.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))
              : children}
          </select>
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-brand-text-secondary">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
        </div>
        {error ? (
          <span className="text-xs text-error font-medium">{error}</span>
        ) : helperText ? (
          <span className="text-xs text-brand-text-secondary">{helperText}</span>
        ) : null}
      </div>
    );
  }
);

SelectField.displayName = 'SelectField';
