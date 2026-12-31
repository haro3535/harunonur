import { featured, more, type Project } from "@/content/site";
import { ArrowUpRight } from "./Icons";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { Spotlight } from "./Spotlight";

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li key={t} className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[0.7rem] text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}

function FeaturedCard({ p }: { p: Project }) {
  return (
    <Spotlight className="group flex h-full flex-col rounded-2xl border border-line p-6 transition-colors duration-300 hover:border-fg/20 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-medium tracking-tight">{p.name}</h3>
          <p className="mt-1 text-sm text-muted">{p.tagline}</p>
        </div>
        <span className="shrink-0 rounded-full bg-fg/[0.05] px-2.5 py-1 font-mono text-[0.7rem] text-muted">
          {p.status}
        </span>
      </div>
      <p className="mt-5 leading-relaxed text-muted">{p.body}</p>
      <ul className="mt-5 space-y-2">
        {p.highlights.map((h) => (
          <li key={h} className="flex gap-3 text-sm leading-relaxed text-muted">
            <span className="mt-[0.55em] size-1 shrink-0 rounded-full bg-accent" aria-hidden />
            {h}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-6">
        <Tags items={p.stack} />
      </div>
    </Spotlight>
  );
}

function MoreRow({ p }: { p: Project }) {
  const inner = (
    <>
      <div className="min-w-0">
        <div className="flex items-baseline gap-3">
          <h4 className="font-medium">{p.name}</h4>
          <span className="truncate text-sm text-faint">{p.tagline}</span>
        </div>
        <p className="mt-1 text-sm leading-relaxed text-muted">{p.body}</p>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <span className="hidden font-mono text-[0.7rem] text-faint sm:inline">{p.stack.join(" · ")}</span>
        {p.href && (
          <ArrowUpRight className="size-4 text-faint transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
        )}
      </div>
    </>
  );
  const cls = "group flex items-center justify-between gap-6 py-5";
  return p.href ? (
    <a href={p.href} target="_blank" rel="noopener" className={cls}>
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

export function Work() {
  return (
    <Section id="work" index="03" title="Selected work">
      <div className="grid gap-4 md:grid-cols-2">
        {featured.map((p, i) => (
          <Reveal key={p.name} delay={(i % 2) * 100}>
            <FeaturedCard p={p} />
          </Reveal>
        ))}
      </div>

      <Reveal as="h3" className="mt-20 font-mono text-xs uppercase tracking-[0.18em] text-faint">
        More projects
      </Reveal>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {more.map((p, i) => (
          <Reveal as="li" key={p.name} delay={i * 50}>
            <MoreRow p={p} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
