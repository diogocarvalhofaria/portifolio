import { SectionHeading } from "@/components/ui/section-heading";
import { skills } from "@/lib/data/skills";

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-label="Skills: expectativa vs realidade"
      className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6"
    >
      <SectionHeading
        eyebrow="Skills"
        title="Expectativa vs. realidade"
        description="O que colocaria no LinkedIn e o que de fato acontece quando o alarme dispara às 18h de sexta."
      />

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {skills.map((skill) => (
          <div
            key={skill.topic}
            className="rounded-sm border border-zinc-800 bg-zinc-900/50 p-5"
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-wide text-zinc-600">
              {skill.topic}
            </p>

            <p className="mt-3 text-sm text-zinc-500 line-through decoration-zinc-700">
              {skill.expectation}
            </p>

            <p className="mt-2 flex gap-2 text-sm leading-relaxed text-zinc-300">
              <span className="text-amber-500" aria-hidden="true">
                &raquo;
              </span>
              {skill.reality}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
