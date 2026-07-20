type RingColor = "indigo" | "emerald" | "amber" | "crimson";

interface RingProps {
  progress: number; // 0-1, can exceed 1 for over-target values
  size?: number;
  strokeWidth?: number;
  color?: RingColor;
  children?: React.ReactNode;
}

const colorVar: Record<RingColor, string> = {
  indigo: "var(--indigo)",
  emerald: "var(--emerald)",
  amber: "var(--amber)",
  crimson: "var(--crimson)",
};

export default function Ring({
  progress,
  size = 88,
  strokeWidth = 7,
  color = "indigo",
  children,
}: RingProps) {
  const clamped = Math.min(1, Math.max(0, progress));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - clamped);

  return (
    <div
      className="relative flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--border)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={colorVar[color]}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.6s cubic-bezier(0.2,0.8,0.2,1), stroke 0.3s ease" }}
        />
      </svg>
      {children && (
        <div className="absolute inset-0 flex items-center justify-center">
          {children}
        </div>
      )}
    </div>
  );
}

export function ringColorForProgress(current: number, target: number, isAttentionMetric = false): RingColor {
  if (target <= 0) return "indigo";
  const ratio = current / target;
  if (ratio >= 1) return "emerald";
  if (isAttentionMetric) return "amber";
  return "indigo";
}
