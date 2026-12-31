import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
      <Reveal className="mb-12 flex items-baseline gap-4">
        <span className="font-mono text-xs text-accent">{index}</span>
        <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">{title}</h2>
        <span className="h-px flex-1 translate-y-[-0.35rem] bg-line" aria-hidden />
      </Reveal>
      {children}
    </section>
  );
}
