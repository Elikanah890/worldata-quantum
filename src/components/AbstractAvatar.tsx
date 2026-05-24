// Deterministic geometric gradient avatar for team placeholders.
export function AbstractAvatar({ seed, className = "" }: { seed: string; className?: string }) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  const hue1 = h % 360;
  const hue2 = (hue1 + 60) % 360;
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 30% 30%, hsl(${hue1} 90% 60% / 0.9), transparent 55%), radial-gradient(circle at 70% 70%, hsl(${hue2} 85% 55% / 0.8), transparent 55%), linear-gradient(135deg, #0F172A, #1E1B4B)`,
        }}
      />
      <svg viewBox="0 0 100 100" className="relative h-full w-full opacity-50 mix-blend-screen">
        <defs>
          <linearGradient id={`g-${seed}`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#A855F7" stopOpacity="0.7" />
            <stop offset="1" stopColor="#E11D48" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        {Array.from({ length: 6 }).map((_, i) => (
          <circle
            key={i}
            cx={20 + ((h >> (i * 3)) % 60)}
            cy={20 + ((h >> (i * 2 + 1)) % 60)}
            r={3 + ((h >> i) % 10)}
            fill="none"
            stroke={`url(#g-${seed})`}
            strokeWidth="0.5"
          />
        ))}
      </svg>
    </div>
  );
}
