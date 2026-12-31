import { stack } from "@/content/site";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Stack() {
  return (
    <Section id="stack" index="04" title="Toolbox">
      <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {stack.map((g, i) => (
          <Reveal key={g.group} delay={i * 70}>
            <dt className="font-mono text-xs uppercase tracking-[0.18em] text-faint">{g.group}</dt>
            <dd className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-[0.95rem] text-fg">
              {g.items.map((it, j) => (
                <span key={it}>
                  {it}
                  {j < g.items.length - 1 && <span className="ml-3 text-faint">/</span>}
                </span>
              ))}
            </dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
