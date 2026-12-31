import { hero, site } from "@/content/site";
import { ArrowDown, ArrowUpRight } from "./Icons";

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div className="hero-grid absolute inset-0 -z-10" aria-hidden />
      <div
        className="hero-glow absolute left-1/2 top-[-10%] -z-10 size-[70rem] -translate-x-1/2 rounded-full"
        aria-hidden
      />

      <div className="mx-auto flex min-h-[100svh] max-w-5xl flex-col justify-center px-6 pb-16 pt-28">
        <p className="rise font-mono text-xs uppercase tracking-[0.18em] text-muted" style={{ "--d": "80ms" } as React.CSSProperties}>
          {hero.eyebrow}
        </p>

        <h1 className="mt-6 text-[clamp(2.75rem,8vw,5.75rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
          <span
            className="rise mb-5 block text-xl font-medium tracking-tight text-fg sm:text-2xl"
            style={{ "--d": "140ms" } as React.CSSProperties}
          >
            {site.name}
          </span>
          {hero.title.map((line, i) => (
            <span
              key={line}
              className={`rise block ${i === 1 ? "text-muted" : ""}`}
              style={{ "--d": `${200 + i * 140}ms` } as React.CSSProperties}
            >
              {line}
            </span>
          ))}
        </h1>

        <p
          className="rise mt-8 max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
          style={{ "--d": "520ms" } as React.CSSProperties}
        >
          {hero.lead}
        </p>

        <div className="rise mt-10 flex flex-wrap items-center gap-3" style={{ "--d": "680ms" } as React.CSSProperties}>
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-transform duration-200 hover:-translate-y-0.5"
          >
            See my work
            <ArrowDown className="size-4 transition-transform duration-200 group-hover:translate-y-0.5" />
          </a>
          <a
            href={`mailto:${site.email}`}
            className="group inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-medium text-fg transition-colors duration-200 hover:border-fg/30"
          >
            Get in touch
            <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        <div
          className="rise mt-16 inline-flex items-center gap-3 self-start rounded-full border border-line bg-card px-4 py-2 text-sm text-muted backdrop-blur"
          style={{ "--d": "860ms" } as React.CSSProperties}
        >
          <span className="pulse-dot size-2 rounded-full bg-accent" aria-hidden />
          {hero.status}
        </div>
      </div>
    </section>
  );
}
