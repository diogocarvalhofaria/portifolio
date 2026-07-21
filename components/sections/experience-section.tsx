import { SectionHeading } from "@/components/ui/section-heading";
import { TechBadge } from "@/components/ui/tech-badge";
import { experience } from "@/lib/data/experience";

export function ExperienceSection() {
  return (
    <section
      id="experiencia"
      aria-label="Experiência profissional"
      className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6"
    >
      <SectionHeading eyebrow="Trajetória" title="Experiência profissional" />

      <ol className="mt-10 space-y-10 border-l border-zinc-800 pl-6">
        {experience.map((item) => (
          <li key={item.period} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[27px] top-1.5 h-2.5 w-2.5 border-2 border-amber-500 bg-zinc-950"
            />
            <p className="font-mono text-xs text-amber-500">
              {item.period}
            </p>
            <h3 className="mt-1 font-mono text-base font-semibold text-zinc-50">
              {item.role}
              {item.company && (
                <span className="text-zinc-500"> · {item.company}</span>
              )}
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400">
              {item.description}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {item.skills.map((skill) => (
                <TechBadge key={skill} label={skill} />
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
