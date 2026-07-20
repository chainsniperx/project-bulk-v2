type AccentColor = "indigo" | "emerald" | "amber" | "crimson" | "none";

interface StatCardProps {
  label: string;
  value: string;
  sub?: string;
  accent?: AccentColor;
  className?: string;
}

const accentText: Record<AccentColor, string> = {
  indigo: "text-indigo",
  emerald: "text-emerald",
  amber: "text-amber",
  crimson: "text-crimson",
  none: "text-fg-dim",
};

export default function StatCard({ label, value, sub, accent = "none", className = "" }: StatCardProps) {
  return (
    <div
      className={`card-hover rounded-2xl border border-border bg-surface px-4 py-4 flex flex-col gap-1.5 ${className}`}
    >
      <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-fg-faint">
        {label}
      </span>
      <span className="text-[26px] font-semibold tabular tracking-tight leading-none">{value}</span>
      {sub && <span className={`text-xs font-medium ${accentText[accent]}`}>{sub}</span>}
    </div>
  );
}
