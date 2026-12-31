import { site } from "@/content/site";
import { ArrowUpRight, GitHub, LinkedIn, Mail } from "./Icons";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <Reveal className="rounded-3xl border border-line bg-card p-8 sm:p-14">
        <p className="font-mono text-xs text-accent">05</p>
        <h2 className="mt-4 max-w-2xl text-3xl font-medium tracking-tight sm:text-5xl">
          Have a product to build or data to tame?
        </h2>
        <p className="mt-5 max-w-xl text-lg text-muted">
          I&apos;m open to freelance work, collaborations and interesting problems. The fastest way to reach me is email.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={`mailto:${site.email}`}
            className="group inline-flex items-center gap-2.5 rounded-full bg-fg px-5 py-3 text-sm font-medium text-bg transition-transform duration-200 hover:-translate-y-0.5"
          >
            <Mail />
            {site.email}
          </a>
          {site.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener"
              className="group inline-flex items-center gap-2.5 rounded-full border border-line px-5 py-3 text-sm text-fg transition-colors duration-200 hover:border-fg/30"
            >
              {s.label === "GitHub" ? <GitHub /> : <LinkedIn />}
              {s.label}
              <ArrowUpRight className="size-3.5 text-faint transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
