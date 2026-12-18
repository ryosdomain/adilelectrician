import { ReactNode } from "react";

export function Eyebrow({ number, children }: { number: string; children: ReactNode }) {
  return <p className="flex items-center gap-3 text-sm font-bold tracking-[.16em] text-amber uppercase"><span className="font-mono text-sm tracking-normal">{number}</span><span className="h-px w-6 bg-amber/65" />{children}</p>
}