export function EstratoMark({
  size = 28,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect width="64" height="64" rx="3" fill="#161514" />
      <rect
        x="0.75"
        y="0.75"
        width="62.5"
        height="62.5"
        rx="2.5"
        fill="none"
        stroke="#F5F2EC"
        strokeOpacity="0.18"
        strokeWidth="1.5"
      />
      <line
        x1="14"
        y1="13"
        x2="14"
        y2="51"
        stroke="#F5F2EC"
        strokeOpacity="0.3"
        strokeWidth="1.5"
      />
      <rect x="20" y="15.5" width="30" height="4.5" fill="#F5F2EC" fillOpacity="0.45" />
      <rect x="20" y="25.5" width="24" height="4.5" fill="#F5F2EC" fillOpacity="0.72" />
      <rect x="20" y="35.5" width="32" height="5" fill="#D97A57" />
      <rect x="20" y="46" width="27" height="5.5" fill="#F5F2EC" />
    </svg>
  );
}

export function EstelaReticle({ size = 44 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      aria-hidden="true"
      className="shrink-0"
    >
      <circle
        cx="24"
        cy="24"
        r="22"
        fill="none"
        stroke="rgba(245, 242, 236, 0.16)"
        strokeWidth="1"
      />
      <circle
        cx="24"
        cy="24"
        r="14"
        fill="none"
        stroke="#D97A57"
        strokeOpacity="0.55"
        strokeWidth="1"
        className="reticle-ring"
      />
      <line x1="24" y1="2" x2="24" y2="10" stroke="rgba(245,242,236,0.35)" strokeWidth="1" />
      <line x1="24" y1="38" x2="24" y2="46" stroke="rgba(245,242,236,0.35)" strokeWidth="1" />
      <line x1="2" y1="24" x2="10" y2="24" stroke="rgba(245,242,236,0.35)" strokeWidth="1" />
      <line x1="38" y1="24" x2="46" y2="24" stroke="rgba(245,242,236,0.35)" strokeWidth="1" />
      <circle cx="24" cy="24" r="3.5" fill="#D97A57" />
    </svg>
  );
}
