import { education, experience } from "@/content/site";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section id="experience" index="02" title="Experience">
      <ol className="relative">
        {experience.map((job, i) => (
          <Reveal
            as="li"
            key={job.role + job.org}
            delay={i * 60}
            className="group grid gap-2 border-t border-line py-8 first:border-t-0 first:pt-0 sm:grid-cols-[11rem_1fr] sm:gap-8"
          >
            <div className="font-mono text-xs leading-6 text-faint">
              <div>{job.period}</div>
              {job.place && <div>{job.place}</div>}
            </div>
            <div>
              <h3 className="text-lg font-medium tracking-tight">
                {job.role}
                <span className="text-muted"> · {job.org}</span>
              </h3>
              <ul className="mt-3 space-y-2">
                {job.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[0.95rem] leading-relaxed text-muted">
                    <span className="mt-[0.7em] h-px w-3 shrink-0 bg-faint transition-all duration-300 group-hover:w-4 group-hover:bg-accent" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>

      <Reveal className="mt-4 grid gap-2 rounded-2xl border border-line bg-card p-6 sm:grid-cols-[11rem_1fr] sm:gap-8">
        <div className="font-mono text-xs leading-6 text-faint">{education.period}</div>
        <div>
          <h3 className="font-medium">
            {education.degree}
            <span className="text-muted"> · {education.school}</span>
          </h3>
          <p className="mt-1 text-sm text-muted">{education.extra}</p>
        </div>
      </Reveal>
    </Section>
  );
}
