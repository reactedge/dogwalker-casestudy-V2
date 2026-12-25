import type { ReactNode } from "react";

export default function HeroCard({ children }: { children: ReactNode }) {
  return (
    <div className="hero">
      <div className="wrap">{children}</div>
      <svg className="heart" aria-hidden="true" viewBox="0 0 90 84" fill="none" stroke="white" strokeWidth="5" strokeLinecap="round">
        <path d="M56 75C35 62 -8 48 7 24Q22 6 46 36C42 -8 86 -6 81 24Q79 43 57 70" />
      </svg>
      <svg className="wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
        <path fill="var(--paper)" d="M0 26C260 -36 508 87 861 35S1228 10 1440 28V60H0Z" />
      </svg>
    </div>
  );
}
