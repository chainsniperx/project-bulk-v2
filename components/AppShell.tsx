"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import BottomNav from "@/components/BottomNav";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const onboarded = useStore((s) => s.profile.onboarded);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- standard hydration guard pattern
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    if (!onboarded && pathname !== "/onboarding") {
      router.replace("/onboarding");
    }
    if (onboarded && pathname === "/onboarding") {
      router.replace("/");
    }
  }, [hydrated, onboarded, pathname, router]);

  if (!hydrated) {
    return <div className="min-h-screen bg-bg" />;
  }

  const showNav = pathname !== "/onboarding";

  return (
    <>
      <div className={`flex-1 ${showNav ? "pb-24" : ""}`}>{children}</div>
      {showNav && <BottomNav />}
    </>
  );
}
