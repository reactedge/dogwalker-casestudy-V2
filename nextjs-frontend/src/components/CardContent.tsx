import type { ReactNode } from "react";

export default function CardContent({ children }: { children: ReactNode }) {
  return <div className="card">{children}</div>;
}
