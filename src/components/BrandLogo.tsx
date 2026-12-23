interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export function BrandLogo({ variant = 'dark', size = 'sm' }: BrandLogoProps) {
  const iconSize = size === 'sm' ? 'w-7 h-7' : 'w-8 h-8';
  const strokePrimary = variant === 'light' ? '#FFFFFF' : '#0E3B2E';
  const accentFill = variant === 'light' ? '#D6C3A1' : '#856638';
  const textClass =
    size === 'sm'
      ? 'font-display text-[17px] md:text-[18px] font-semibold tracking-[0.06em] whitespace-nowrap'
      : 'font-display text-[21px] md:text-[22px] font-semibold tracking-[0.06em] whitespace-nowrap';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0">
      <svg
        viewBox="0 0 36 36"
        className={`${iconSize} shrink-0`}
        fill="none"
        aria-hidden="true"
      >
        {/* Outer global ring */}
        <circle cx="18" cy="18" r="15.5" stroke={strokePrimary} strokeWidth="1.25" />
        {/* Inner horizon arc representing sky & earth */}
        <path
          d="M5.5 23.5 C12.5 20.5, 23.5 20.5, 30.5 23.5"
          stroke={accentFill}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        {/* Three rising ecosystem pillars converging upward */}
        <path
          d="M11 22.8 L11 16.5 C11 13.8, 13.6 11.4, 18 8.2 C22.4 11.4, 25 13.8, 25 16.5 L25 22.8"
          stroke={strokePrimary}
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <line
          x1="18"
          y1="8.4"
          x2="18"
          y2="21.6"
          stroke={strokePrimary}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M14.2 22.1 L14.2 17.5 L18 13.8 L21.8 17.5 L21.8 22.1"
          stroke={accentFill}
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        {/* Zenith prosperity star diamond */}
        <path d="M18 4.4 L19.4 6.2 L18 8 L16.6 6.2 Z" fill={accentFill} />
      </svg>
      <span className={textClass}>SKY PROSPERITY GROUP</span>
    </span>
  );
}
