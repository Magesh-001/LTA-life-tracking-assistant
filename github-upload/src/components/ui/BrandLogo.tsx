import React from 'react';

interface BrandLogoProps {
  size?: number;
  showText?: boolean;
  showTagline?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 36,
  showText = true,
  showTagline = false,
  className = '',
}) => {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 56 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="LTA Logo Mark"
        className="shrink-0 transition-transform duration-200 hover:scale-105"
      >
        <defs>
          <linearGradient id="ltaGradLogo" x1="8" y1="48" x2="48" y2="8" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7655F5" />
            <stop offset="60%" stopColor="#A78BFA" />
            <stop offset="100%" stopColor="#C4B5FD" />
          </linearGradient>
        </defs>
        <path
          d="M14 44C14 26.3269 26.3269 14 44 14C44 31.6731 31.6731 44 14 44Z"
          fill="url(#ltaGradLogo)"
          fillOpacity="0.22"
        />
        <path
          d="M16 42C16 27.6406 27.6406 16 42 16"
          stroke="url(#ltaGradLogo)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M16 42C24.8366 42 32 34.8366 32 26"
          stroke="#7655F5"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M43 9L44.6 13.4L49 15L44.6 16.6L43 21L41.4 16.6L37 15L41.4 13.4L43 9Z"
          fill="#7655F5"
        />
      </svg>

      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className="font-display text-2xl font-normal tracking-tight text-brand-text">
              LTA
            </span>
            <span className="hidden sm:inline-block text-xs font-semibold px-1.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container">
              Life OS
            </span>
          </div>
          {showTagline && (
            <span className="text-xs text-brand-text-secondary tracking-wide font-normal">
              Design Your Days. Build Your Future.
            </span>
          )}
        </div>
      )}
    </div>
  );
};
