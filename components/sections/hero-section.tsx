import { ConcorrenciaButton } from "@/components/ui/concorrencia-button";

const STACK_STRIP = [
  "NestJS",
  "GraphQL",
  "PostgreSQL",
  "Docker",
  "CI/CD",
  "Grafana Loki",
];

export function HeroSection() {
  return (
    <section
      aria-label="Introdução"
      className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-16 sm:px-6 sm:py-24"
    >
      <p className="font-mono text-sm text-amber-500">
        Desenvolvedor Backend
      </p>

      <h1 className="max-w-2xl font-mono text-3xl font-semibold leading-tight tracking-tight text-zinc-50 sm:text-5xl sm:leading-tight">
        Desenvolvedor Back-End, Resolvedor de BOs e Sobrevivente de
        Arquiteturas Caóticas.
      </h1>

      <p className="max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
        Comecei no suporte sem saber nem dar um <code>cd</code> direito no
        terminal Linux. Hoje desenho arquiteturas com NestJS, filas e
        observabilidade — e ainda descubro um BO novo por semana.
      </p>

      <div className="flex flex-wrap gap-3 pt-2">
        <a
          href="#projetos"
          className="rounded-sm bg-amber-500 px-5 py-2.5 font-mono text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-400"
        >
          Ver projetos
        </a>
        <a
          href="#contato"
          className="rounded-sm border border-zinc-700 px-5 py-2.5 font-mono text-sm font-semibold text-zinc-200 transition-colors hover:border-zinc-500"
        >
          Entrar em contato
        </a>
      </div>

      <div className="flex flex-col gap-2 pt-2">
        <p className="font-mono text-xs text-zinc-600">
          prova de conceito: concorrência em produção
        </p>
        <ConcorrenciaButton />
      </div>

      <ul className="flex flex-wrap gap-x-4 gap-y-2 pt-6 font-mono text-xs text-zinc-600">
        {STACK_STRIP.map((tech, index) => (
          <li key={tech} className="flex items-center gap-4">
            {tech}
            {index < STACK_STRIP.length - 1 && (
              <span aria-hidden="true" className="text-zinc-800">
                /
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
