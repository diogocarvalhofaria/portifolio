import Link from "next/link";
import { TechBadge } from "@/components/ui/tech-badge";

export function CaseStudyHeader({
  title,
  summary,
  stack,
}: {
  title: string;
  summary: string;
  stack: string[];
}) {
  return (
    <header className="mx-auto w-full max-w-3xl px-4 pt-12 pb-10 sm:px-6 sm:pt-20">
      <Link
        href="/#projetos"
        className="text-sm text-zinc-500 transition-colors hover:text-zinc-300"
      >
        ← Voltar para projetos
      </Link>

      <p className="mt-6 font-mono text-sm text-amber-500">Estudo de caso</p>

      <h1 className="mt-2 font-mono text-2xl font-semibold leading-tight tracking-tight text-zinc-50 sm:text-4xl">
        {title}
      </h1>

      <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
        {summary}
      </p>

      <ul className="mt-6 flex flex-wrap gap-2">
        {stack.map((tech) => (
          <li key={tech}>
            <TechBadge label={tech} />
          </li>
        ))}
      </ul>
    </header>
  );
}
