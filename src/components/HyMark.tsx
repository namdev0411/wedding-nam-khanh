function Xi({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`} fill="currentColor">
      <rect x="22" y="8" width="56" height="7" />
      <rect x="46.5" y="8" width="7" height="28" />
      <rect x="10" y="36" width="80" height="7" />
      <rect x="24" y="52" width="52" height="7" />
      <rect x="24" y="52" width="7" height="34" />
      <rect x="69" y="52" width="7" height="34" />
      <rect x="24" y="79" width="52" height="7" />
      <rect x="16" y="96" width="7" height="20" />
      <rect x="77" y="96" width="7" height="20" />
      <rect x="10" y="112" width="80" height="7" />
      <rect x="24" y="128" width="52" height="7" />
      <rect x="24" y="128" width="7" height="40" />
      <rect x="69" y="128" width="7" height="40" />
      <rect x="24" y="161" width="52" height="7" />
    </g>
  );
}

export function HyMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 180"
      aria-hidden="true"
      focusable="false"
    >
      <Xi x={0} />
      <Xi x={100} />
    </svg>
  );
}
