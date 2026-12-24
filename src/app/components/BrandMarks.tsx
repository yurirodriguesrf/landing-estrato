export function EstratoMark({
  size = 24,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" className={`shrink-0 ${className}`}>
      <g fill="currentColor">
        <rect x="10" y="12" width="40" height="6" opacity=".45" />
        <rect x="10" y="24" width="32" height="6" opacity=".7" />
        <rect x="10" y="36" width="44" height="7" fill="#C16B45" />
        <rect x="10" y="49" width="36" height="7" />
      </g>
    </svg>
  );
}
