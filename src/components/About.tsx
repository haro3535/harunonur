import Image from "next/image";
import { about } from "@/content/site";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" index="01" title="About">
      <div className="grid gap-12 md:grid-cols-[1fr_15rem]">
        <div className="space-y-5 text-lg leading-relaxed text-muted">
          {about.paragraphs.map((p, i) => (
            <Reveal as="p" key={i} delay={i * 80} className={i === 0 ? "text-fg" : ""}>
              {p}
            </Reveal>
          ))}
        </div>
        <Reveal delay={120} className="order-first md:order-none">
          <div className="relative aspect-[4/5] w-40 overflow-hidden rounded-2xl border border-line md:w-full">
            <Image
              src="/pp.jpg"
              alt="Harun Onur"
              fill
              sizes="(min-width: 768px) 240px, 160px"
              className="object-cover object-[50%_35%] grayscale transition duration-700 hover:grayscale-0"
              priority={false}
            />
          </div>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
        {about.focus.map((f, i) => (
          <Reveal key={f.title} delay={i * 90} className="bg-bg p-6">
            <h3 className="text-sm font-medium text-fg">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{f.body}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
