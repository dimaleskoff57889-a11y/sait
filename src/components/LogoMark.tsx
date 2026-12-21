/** Стрелка, направляющие шахты и коробка на подвижной платформе. */
export function LogoMark({ className, size = 48 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden>
      <path d="M4 16 18 8v8l-7 4v20l-7-4z" fill="#edf4fa" />
      <path d="M60 16 46 8v8l7 4v20l7-4z" fill="#a8bfd3" />
      <path d="M32 1 18 15h9v9l5-3 5 3v-9h9z" fill="#ffb31c" />
      <g className="logo-platform">
        <path d="M32 25 46 32 32 39 18 32Z" fill="#f4f8fc" />
        <path d="m18 35 12.5 6.5V52L18 45.5Z" fill="#c6d6e5" />
        <path d="M46 35 33.5 41.5V52L46 45.5Z" fill="#8ca7c0" />
        <path d="M4 41 32 55 60 41v8L32 63 4 49Z" fill="#ffb31c" />
        <path d="M32 55 60 41v8L32 63Z" fill="#ec8a08" />
      </g>
    </svg>
  );
}
