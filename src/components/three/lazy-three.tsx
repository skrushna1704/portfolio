"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";

const ProfileCardScene = dynamic(
  () => import("@/components/three/profile-card-scene").then((m) => m.ProfileCardScene),
  {
    ssr: false,
    loading: () => (
      <div className="h-40 w-full animate-pulse rounded-2xl border border-white/10 bg-white/5" />
    ),
  },
);

export function LazyThreeHero() {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return <ProfileCardScene />;
}
