import type { ReactNode } from "react";

export default function HeroCard({ children }: { children: ReactNode }) {
  return (
    <header className="card hero">
      <div>{children}</div>
      <svg aria-hidden="true" viewBox="0 0 220 180" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
        <path d="M110 82 206 125 110 169 14 125Z" strokeDasharray="5 5" />
        <path d="M14 96 110 53 206 96V105L110 149 14 105Z" fill="var(--primary)" />
        <path d="M14 96 110 140 206 96M110 140V149" />
        <path d="M14 69 110 26 206 69V78L110 122 14 78Z" fill="var(--primary)" />
        <path d="M14 69 110 113 206 69M110 113V122" />
        <path d="M14 49 110 6 206 49V58L110 102 14 58Z" fill="var(--accent)" />
        <path d="M14 49 110 93 206 49M110 93V102" />
        <path d="M90 39 68 49 90 59M130 39 152 49 130 59M119 34 101 64" strokeWidth="5" strokeLinecap="round" />
      </svg>
    </header>
  );
}
