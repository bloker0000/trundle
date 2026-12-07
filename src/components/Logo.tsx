// the little car of trundle, drawn here once. app icons and favicon are made from the same shapes
export function Logo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" role="img" aria-label="Trundle">
      <rect width="64" height="64" rx="16" fill="var(--color-butter)" />
      <path
        fill="var(--color-indigo)"
        d="M14 44V27c0-7.2 5.2-12 12.4-12h8.9c4.6 0 8.2 2.2 10.2 6.2l3.6 7.3c2.4 1 3.9 3 3.9 5.9V44a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2Z"
      />
      <path
        fill="var(--color-butter)"
        d="M19.5 30.5v-3.2c0-4 2.8-6.8 6.8-6.8h1.7a1.5 1.5 0 0 1 1.5 1.5v8.5a1.5 1.5 0 0 1-1.5 1.5h-7a1.5 1.5 0 0 1-1.5-1.5ZM33.5 30.5V22a1.5 1.5 0 0 1 1.5-1.5h.6c2.4 0 4.2 1.1 5.3 3.2l3 6.1a1.5 1.5 0 0 1-1.3 2.2H35a1.5 1.5 0 0 1-1.5-1.5Z"
      />
      <g fill="var(--color-indigo)" stroke="var(--color-butter)" strokeWidth="3">
        <circle cx="23" cy="46" r="7" />
        <circle cx="44" cy="46" r="7" />
      </g>
      <g fill="var(--color-paper)">
        <circle cx="23" cy="46" r="2.2" />
        <circle cx="44" cy="46" r="2.2" />
      </g>
    </svg>
  )
}
