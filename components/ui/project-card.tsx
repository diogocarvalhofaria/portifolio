import Link from "next/link";
import type { Project } from "@/lib/types/project";
import { TechBadge } from "@/components/ui/tech-badge";

const STATUS_LABEL: Record<Project["status"], string> = {
  "in-progress": "Em desenvolvimento",
  planned: "Planejado",
  live: "Em produção",
};

const CONTEXT_LABEL: Record<Project["context"], string> = {
  "freelance-client": "Projeto freelance · cliente",
  "personal-lab": "Laboratório pessoal",
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col gap-5 rounded-sm border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-mono text-lg font-semibold text-zinc-50">
            {project.name}
          </h3>
          <p className="mt-1 text-xs font-medium text-zinc-500">
            {CONTEXT_LABEL[project.context]}
          </p>
        </div>
        <span className="shrink-0 rounded-sm border border-zinc-700 px-2.5 py-1 font-mono text-xs font-medium text-zinc-400">
          {STATUS_LABEL[project.status]}
        </span>
      </div>

      <p className="text-sm leading-relaxed text-zinc-400">
        {project.tagline}
      </p>

      <div>
        <h4 className="font-mono text-xs font-semibold uppercase tracking-wide text-zinc-500">
          Arquitetura
        </h4>
        <ul className="mt-2 space-y-1.5">
          {project.architectureHighlights.map((highlight) => (
            <li
              key={highlight}
              className="flex gap-2 text-sm text-zinc-300"
            >
              <span className="text-amber-500" aria-hidden="true">
                &raquo;
              </span>
              {highlight}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto flex flex-wrap gap-2 pt-2">
        {project.stack.map((tech) => (
          <TechBadge key={tech} label={tech} />
        ))}
      </div>

      {(project.caseStudyHref || project.repoUrl || project.liveUrl) && (
        <div className="flex flex-wrap gap-4 pt-1 text-sm font-medium">
          {project.caseStudyHref && (
            <Link
              href={project.caseStudyHref}
              className="text-amber-500 underline-offset-4 hover:underline"
            >
              Ler case completo →
            </Link>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-300 underline-offset-4 hover:text-amber-400 hover:underline"
            >
              Repositório
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-300 underline-offset-4 hover:text-amber-400 hover:underline"
            >
              Ver projeto
            </a>
          )}
        </div>
      )}
    </article>
  );
}
