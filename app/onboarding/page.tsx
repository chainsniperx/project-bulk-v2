"use client";

import { useMemo, useState } from "react";
import { useStore } from "@/lib/store";
import { calculateTargets } from "@/lib/calculations";
import { Gender, Goal } from "@/lib/types";

const steps = ["name", "stats", "gender", "goal", "target", "summary"] as const;
type Step = (typeof steps)[number];

export default function OnboardingPage() {
  const completeOnboarding = useStore((s) => s.completeOnboarding);
  const [stepIndex, setStepIndex] = useState(0);
  const step: Step = steps[stepIndex];

  const [name, setName] = useState("");
  const [age, setAge] = useState(22);
  const [heightCm, setHeightCm] = useState(175);
  const [weightKg, setWeightKg] = useState(60);
  const [targetWeightKg, setTargetWeightKg] = useState(70);
  const [gender, setGender] = useState<Gender>("male");
  const [goal, setGoal] = useState<Goal>("gain-muscle");

  const targets = useMemo(
    () => calculateTargets({ age, heightCm, weightKg, gender, goal }),
    [age, heightCm, weightKg, gender, goal]
  );

  const next = () => setStepIndex((i) => Math.min(i + 1, steps.length - 1));
  const back = () => setStepIndex((i) => Math.max(i - 1, 0));

  const finish = () => {
    completeOnboarding({
      name: name.trim() || "Lifter",
      age,
      heightCm,
      weightKg,
      targetWeightKg,
      gender,
      goal,
      ...targets,
    });
  };

  return (
    <div className="min-h-screen flex flex-col px-6 pt-14 pb-10">
      <div className="flex gap-1.5 mb-10">
        {steps.map((s, i) => (
          <div
            key={s}
            className={`h-[3px] flex-1 rounded-full transition-colors ${
              i <= stepIndex ? "bg-indigo" : "bg-border"
            }`}
          />
        ))}
      </div>

      <div className="flex-1 animate-fade-in" key={step}>
        {step === "name" && (
          <StepBlock
            eyebrow="01 — Welcome"
            title="What should we call you?"
            body="This app is built for one goal: putting muscle on a naturally skinny frame."
          >
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full bg-transparent border-b border-border-strong text-2xl font-medium py-3 outline-none focus:border-indigo placeholder:text-fg-faint"
            />
          </StepBlock>
        )}

        {step === "stats" && (
          <StepBlock eyebrow="02 — Stats" title="Tell us your starting point.">
            <div className="flex flex-col gap-6 mt-2">
              <NumberField label="Age" value={age} onChange={setAge} unit="years" min={13} max={80} />
              <NumberField label="Height" value={heightCm} onChange={setHeightCm} unit="cm" min={130} max={220} />
              <NumberField label="Current weight" value={weightKg} onChange={setWeightKg} unit="kg" min={30} max={150} step={0.5} />
            </div>
          </StepBlock>
        )}

        {step === "gender" && (
          <StepBlock eyebrow="03 — Biological Profile" title="This helps us calculate accurate targets.">
            <div className="flex flex-col gap-3 mt-2">
              {(["male", "female", "other"] as Gender[]).map((g) => (
                <SelectRow key={g} label={capitalize(g)} selected={gender === g} onClick={() => setGender(g)} />
              ))}
            </div>
          </StepBlock>
        )}

        {step === "goal" && (
          <StepBlock eyebrow="04 — Goal" title="What are you training for?">
            <div className="flex flex-col gap-3 mt-2">
              <SelectRow
                label="Gain Muscle"
                sub="Lean, controlled surplus"
                selected={goal === "gain-muscle"}
                onClick={() => setGoal("gain-muscle")}
              />
              <SelectRow
                label="Gain Weight"
                sub="Faster overall weight gain"
                selected={goal === "gain-weight"}
                onClick={() => setGoal("gain-weight")}
              />
              <SelectRow
                label="Maintain Weight"
                sub="Build strength at current weight"
                selected={goal === "maintain-weight"}
                onClick={() => setGoal("maintain-weight")}
              />
            </div>
          </StepBlock>
        )}

        {step === "target" && (
          <StepBlock eyebrow="05 — Target" title="What's your target weight?">
            <NumberField
              label="Target weight"
              value={targetWeightKg}
              onChange={setTargetWeightKg}
              unit="kg"
              min={weightKg}
              max={200}
              step={0.5}
            />
          </StepBlock>
        )}

        {step === "summary" && (
          <StepBlock eyebrow="06 — Your Plan" title="Here's your daily target.">
            <div className="grid grid-cols-2 gap-3 mt-4">
              <SummaryCard label="Calories" value={`${targets.calorieTarget}`} unit="kcal" />
              <SummaryCard label="Protein" value={`${targets.proteinTarget}`} unit="g" />
              <SummaryCard label="Carbs" value={`${targets.carbsTarget}`} unit="g" />
              <SummaryCard label="Fat" value={`${targets.fatTarget}`} unit="g" />
            </div>
            <p className="text-sm text-fg-dim mt-6 leading-relaxed">
              Built for {name.trim() || "you"} — {weightKg}kg to {targetWeightKg}kg. Targets
              adjust automatically as you log weight and update your goal.
            </p>
          </StepBlock>
        )}
      </div>

      <div className="flex gap-3 mt-10">
        {stepIndex > 0 && (
          <button
            onClick={back}
            className="tap flex-1 rounded-full border border-border-strong py-3.5 text-sm font-medium text-fg-dim"
          >
            Back
          </button>
        )}
        {step !== "summary" ? (
          <button
            onClick={next}
            disabled={step === "name" && name.trim().length === 0}
            className="tap flex-1 rounded-full bg-indigo text-white py-3.5 text-sm font-semibold disabled:opacity-30"
          >
            Continue
          </button>
        ) : (
          <button
            onClick={finish}
            className="tap flex-1 rounded-full bg-indigo text-white py-3.5 text-sm font-semibold"
          >
            Start Training
          </button>
        )}
      </div>
    </div>
  );
}

function StepBlock({
  eyebrow,
  title,
  body,
  children,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  children?: React.ReactNode;
}) {
  return (
    <div>
      <span className="text-[11px] uppercase tracking-[0.14em] text-fg-faint">{eyebrow}</span>
      <h1 className="text-[28px] leading-[1.15] font-semibold tracking-tight mt-3">{title}</h1>
      {body && <p className="text-sm text-fg-dim mt-3 leading-relaxed">{body}</p>}
      <div className="mt-8">{children}</div>
    </div>
  );
}

function NumberField({
  label,
  value,
  onChange,
  unit,
  min,
  max,
  step = 1,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  unit: string;
  min: number;
  max: number;
  step?: number;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between mb-3">
        <span className="text-sm text-fg-dim">{label}</span>
        <span className="text-xl font-semibold tabular">
          {value}
          <span className="text-sm text-fg-faint ml-1">{unit}</span>
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1.5 rounded-full bg-border accent-white"
      />
    </div>
  );
}

function SelectRow({
  label,
  sub,
  selected,
  onClick,
}: {
  label: string;
  sub?: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`text-left rounded-xl border px-4 py-4 transition-colors ${
        selected ? "border-indigo bg-surface-2" : "border-border bg-surface"
      }`}
    >
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[15px] font-medium">{label}</div>
          {sub && <div className="text-xs text-fg-faint mt-0.5">{sub}</div>}
        </div>
        <div
          className={`w-4 h-4 rounded-full border ${
            selected ? "bg-indigo border-indigo" : "border-border-strong"
          }`}
        />
      </div>
    </button>
  );
}

function SummaryCard({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <div className="rounded-xl border border-border bg-surface px-4 py-4">
      <div className="text-[11px] uppercase tracking-[0.1em] text-fg-faint">{label}</div>
      <div className="text-xl font-semibold tabular mt-1">
        {value}
        <span className="text-xs text-fg-faint ml-1 font-normal">{unit}</span>
      </div>
    </div>
  );
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
