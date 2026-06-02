interface LogoProps {
  size?: number;
  className?: string;
}

export default function Logo({ size = 44, className = '' }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="F.A.H logo"
    >
      <defs>
        <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
        <linearGradient id="logoGradDark" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
      </defs>

      {/* Outer circle ring */}
      <circle cx="22" cy="22" r="21" fill="url(#logoGrad)" />
      <circle cx="22" cy="22" r="18" fill="none" stroke="white" strokeWidth="0.6" strokeOpacity="0.25" />

      {/* F — left vertical + two horizontals */}
      <line x1="7" y1="13" x2="7" y2="31" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="7" y1="13" x2="13" y2="13" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="7" y1="22" x2="12" y2="22" stroke="white" strokeWidth="2.2" strokeLinecap="round" />

      {/* A — center, two diagonals + crossbar */}
      <line x1="19" y1="31" x2="22" y2="13" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="22" y1="13" x2="25" y2="31" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="20" y1="24" x2="24" y2="24" stroke="white" strokeWidth="2.2" strokeLinecap="round" />

      {/* H — right two verticals + crossbar */}
      <line x1="31" y1="13" x2="31" y2="31" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="37" y1="13" x2="37" y2="31" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="31" y1="22" x2="37" y2="22" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
