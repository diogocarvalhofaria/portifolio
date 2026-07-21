import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "@/components/ui/project-card";
import { TechBadge } from "@/components/ui/tech-badge";
import { projects } from "@/lib/data/projects";

export function ProjectsSection() {
  const featuredProjects = projects.filter((project) => project.featured);
  const labProjects = projects.filter((project) => !project.featured);

  return (
    <section
      id="projetos"
      aria-label="Projetos em destaque"
      className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6"
    >
      <SectionHeading
        eyebrow="Projetos em destaque"
        title="Arquitetura por trás das aplicações"
        description="Mais do que telas, o que sustenta esses projetos: decisões de arquitetura, integrações e trade-offs de escalabilidade."
      />

      <div className="mt-10 grid grid-cols-1 gap-6">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {labProjects.length > 0 && (
        <div className="mt-12">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wide text-zinc-600">
            Também no forno
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {labProjects.map((project) => (
              <article
                key={project.slug}
                className="flex flex-col gap-3 rounded-sm border border-zinc-800/60 p-5"
              >
                <div>
                  <h4 className="font-mono text-sm font-semibold text-zinc-200">
                    {project.name}
                  </h4>
                  <p className="mt-0.5 text-xs text-zinc-500">
                    Laboratório pessoal · Em desenvolvimento
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-zinc-500">
                  {project.tagline}
                </p>
                <div className="mt-1 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <TechBadge key={tech} label={tech} />
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
