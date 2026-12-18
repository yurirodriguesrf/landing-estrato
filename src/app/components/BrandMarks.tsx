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
