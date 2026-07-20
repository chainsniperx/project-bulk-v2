"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "Dashboard", icon: DashboardIcon },
  { href: "/workouts", label: "Workouts", icon: WorkoutIcon },
  { href: "/nutrition", label: "Nutrition", icon: NutritionIcon },
  { href: "/progress", label: "Progress", icon: ProgressIcon },
  { href: "/mission-control", label: "Mission", icon: MissionIcon },
];

const ACTIVE = "#818cf8";
const INACTIVE = "#6f6f7a";

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-md items-stretch justify-between px-2 pb-[calc(env(safe-area-inset-bottom)+6px)] pt-2">
        {items.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className="tap flex flex-1 flex-col items-center gap-1 py-1.5"
            >
              <Icon active={active} />
              <span
                className={`text-[10px] tracking-tight font-medium ${
                  active ? "text-indigo" : "text-fg-faint"
                }`}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

function DashboardIcon({ active }: { active: boolean }) {
  const c = active ? ACTIVE : INACTIVE;
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="7" height="9" rx="1.5" stroke={c} strokeWidth="1.6" />
      <rect x="14" y="3" width="7" height="5" rx="1.5" stroke={c} strokeWidth="1.6" />
      <rect x="14" y="12" width="7" height="9" rx="1.5" stroke={c} strokeWidth="1.6" />
      <rect x="3" y="16" width="7" height="5" rx="1.5" stroke={c} strokeWidth="1.6" />
    </svg>
  );
}

function WorkoutIcon({ active }: { active: boolean }) {
  const c = active ? ACTIVE : INACTIVE;
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
      <path d="M6 8v8M18 8v8M2 10v4M22 10v4M6 12h12" stroke={c} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function NutritionIcon({ active }: { active: boolean }) {
  const c = active ? ACTIVE : INACTIVE;
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 3c-3 2-4 5-4 8a4 4 0 0 0 8 0c0-3-1-6-4-8Z"
        stroke={c}
        strokeWidth="1.6"
      />
      <path d="M12 13v8" stroke={c} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function ProgressIcon({ active }: { active: boolean }) {
  const c = active ? ACTIVE : INACTIVE;
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
      <path d="M4 19V10M12 19V5M20 19v-6" stroke={c} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function MissionIcon({ active }: { active: boolean }) {
  const c = active ? ACTIVE : INACTIVE;
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="8" stroke={c} strokeWidth="1.6" />
      <circle cx="12" cy="12" r="3.2" stroke={c} strokeWidth="1.6" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke={c} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
