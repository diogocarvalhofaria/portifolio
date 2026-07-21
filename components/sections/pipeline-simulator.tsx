"use client";

import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "@/components/ui/section-heading";

interface LogLine {
  id: number;
  message: string;
  className: string;
}

const PIPELINE_STEPS: { message: string; className: string }[] = [
  {
    message: "[GitLab CI] Iniciando pipeline de deploy...",
    className: "text-zinc-400",
  },
  {
    message: "[Docker] Compilando imagem e enviando para o Bucket de artefatos...",
    className: "text-blue-400",
  },
  {
    message: "[Infra] Acessando servidor Linux de produção (máquina limpa)...",
    className: "text-amber-500",
  },
  {
    message: "[Portainer] Disparando webhook para atualização da stack...",
    className: "text-purple-400",
  },
  {
    message: "[Sucesso] Containers no ar, tráfego redirecionado.",
    className: "text-green-500",
  },
];

const STEP_DELAY_MS = 800;

export function PipelineSimulator() {
  const [logs, setLogs] = useState<LogLine[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const logIdRef = useRef(0);

  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach(clearTimeout);
    };
  }, []);

  function runPipeline() {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
    logIdRef.current = 0;

    setLogs([]);
    setIsDone(false);
    setIsRunning(true);

    PIPELINE_STEPS.forEach((step, index) => {
      const timeout = setTimeout(
        () => {
          logIdRef.current += 1;
          setLogs((prev) => [
            ...prev,
            { id: logIdRef.current, message: step.message, className: step.className },
          ]);

          if (index === PIPELINE_STEPS.length - 1) {
            setIsRunning(false);
            setIsDone(true);
          }
        },
        STEP_DELAY_MS * (index + 1),
      );
      timeoutsRef.current.push(timeout);
    });
  }

  return (
    <section
      id="pipeline"
      aria-label="Simulador de pipeline de deploy"
      className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6"
    >
      <SectionHeading
        eyebrow="DevOps"
        title="Código pronto não é código no ar"
        description="GitLab CI, Docker, Portainer e um servidor Linux de produção: o caminho que separa um merge de um deploy de verdade."
      />

      <div className="mt-10 overflow-hidden rounded-sm border border-zinc-800 bg-zinc-950">
        <div className="flex items-center gap-2 border-b border-zinc-800 bg-zinc-900 px-4 py-2.5">
          <span className="h-3 w-3 rounded-full bg-red-500" aria-hidden="true" />
          <span className="h-3 w-3 rounded-full bg-amber-500" aria-hidden="true" />
          <span className="h-3 w-3 rounded-full bg-green-500" aria-hidden="true" />
          <span className="ml-2 font-mono text-xs text-zinc-500">
            bash — deploy@producao
          </span>
        </div>

        <div className="p-4 sm:p-6">
          <button
            type="button"
            onClick={runPipeline}
            disabled={isRunning}
            className="rounded-sm border border-zinc-700 bg-zinc-900 px-4 py-2.5 font-mono text-sm text-emerald-400 transition-colors hover:border-amber-500 hover:text-amber-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isRunning ? "Executando pipeline..." : ">_ git push origin main"}
          </button>

          <div className="mt-4 min-h-36 space-y-1.5 font-mono text-sm">
            {logs.length === 0 && !isRunning && (
              <p className="text-zinc-700">$ aguardando push...</p>
            )}
            {logs.map((log) => (
              <p key={log.id} className={log.className}>
                {log.message}
              </p>
            ))}
            {isDone && (
              <p className="mt-2 font-mono text-xs text-zinc-600">
                ✓ pipeline concluído — pronto pro próximo push.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
