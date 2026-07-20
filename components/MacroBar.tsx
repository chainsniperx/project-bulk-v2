type BarColor = "indigo" | "emerald" | "amber";

const barColorVar: Record<BarColor, string> = {
  indigo: "var(--indigo)",
  emerald: "var(--emerald)",
  amber: "var(--amber)",
};

export default function MacroBar({
  label,
  consumed,
  goal,
  unit,
  color = "indigo",
}: {
  label: string;
  consumed: number;
  goal: number;
  unit: string;
  color?: BarColor;
}) {
  const ratio = goal > 0 ? consumed / goal : 0;
  const pct = Math.min(1, ratio);
  const resolvedColor: BarColor = ratio >= 1 ? "emerald" : color;

  return (
    <div>
      <div className="flex items-baseline justify-between mb-1.5">
        <span className="text-sm text-fg-dim">{label}</span>
        <span className="text-sm tabular">
          <span className="font-semibold text-fg">{Math.round(consumed)}</span>
          <span className="text-fg-faint"> / {goal}{unit}</span>
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-border overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{
            width: `${pct * 100}%`,
            backgroundColor: barColorVar[resolvedColor],
            transition: "width 0.5s cubic-bezier(0.2,0.8,0.2,1), background-color 0.3s ease",
          }}
        />
      </div>
    </div>
  );
}
