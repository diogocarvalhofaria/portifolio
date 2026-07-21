"use client";

import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "@/components/ui/section-heading";

type LogLevel = "info" | "success" | "error";

interface LogEntry {
  id: number;
  message: string;
  level: LogLevel;
}

type Phase = "idle" | "sync-running" | "sync-done" | "queue-running" | "queue-done";

interface Worker {
  id: number;
  status: "idle" | "processing";
  itemId: number | null;
}

const TOTAL_REQUESTS = 50;
const SYNC_TICK_MS = 90;
const QUEUE_TICK_MS = 300;
const WORKER_PROCESSING_MS = 220;

const CHAOS_MESSAGES = [
  "HTTP 503 — DB Connection Timeout",
  "Deadlock detected",
  "API Crashed",
  "ECONNREFUSED — pool de conexões esgotado",
  "Too many connections",
];

const LOG_LEVEL_STYLES: Record<LogLevel, string> = {
  info: "text-zinc-500",
  success: "text-emerald-400",
  error: "text-red-400",
};

const PHASE_LABEL: Record<Phase, string> = {
  idle: "Aguardando",
  "sync-running": "Caos em andamento...",
  "sync-done": "Sistema caiu",
  "queue-running": "Processando com fila...",
  "queue-done": "Concluído sem downtime",
};

function createInitialWorkers(): Worker[] {
  return [
    { id: 1, status: "idle", itemId: null },
    { id: 2, status: "idle", itemId: null },
  ];
}

export function QueueSimulator() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [dbHealth, setDbHealth] = useState(100);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [processed, setProcessed] = useState(0);
  const [failed, setFailed] = useState(0);
  const [queue, setQueue] = useState<number[]>([]);
  const [workers, setWorkers] = useState<Worker[]>(createInitialWorkers());

  const logIdRef = useRef(0);
  const logPanelRef = useRef<HTMLDivElement>(null);
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const queueRef = useRef<number[]>([]);
  const workersRef = useRef<Worker[]>(createInitialWorkers());
  const processedRef = useRef(0);

  function pushLog(message: string, level: LogLevel) {
    logIdRef.current += 1;
    setLogs((prev) => [...prev.slice(-39), { id: logIdRef.current, message, level }]);
  }

  useEffect(() => {
    const panel = logPanelRef.current;
    if (panel) panel.scrollTop = panel.scrollHeight;
  }, [logs]);

  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach(clearTimeout);
    };
  }, []);

  function reset() {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
    queueRef.current = [];
    workersRef.current = createInitialWorkers();
    processedRef.current = 0;
    setPhase("idle");
    setDbHealth(100);
    setLogs([]);
    setProcessed(0);
    setFailed(0);
    setQueue([]);
    setWorkers(createInitialWorkers());
  }

  function startSync() {
    reset();
    pushLog(`${TOTAL_REQUESTS} requisições chegando ao mesmo tempo, direto no banco.`, "info");
    setPhase("sync-running");
  }

  function startQueue() {
    reset();
    const items = Array.from({ length: TOTAL_REQUESTS }, (_, i) => i + 1);
    queueRef.current = items;
    setQueue(items);
    pushLog(`${TOTAL_REQUESTS} pedidos enfileirados instantaneamente.`, "info");
    setPhase("queue-running");
  }

  // Motor do caos síncrono
  useEffect(() => {
    if (phase !== "sync-running") return;

    let count = 0;
    const interval = setInterval(() => {
      count += 1;
      setDbHealth((health) => Math.max(0, health - (count <= 8 ? 18 : 2)));
      setFailed((f) => f + 1);
      const message = CHAOS_MESSAGES[Math.floor(Math.random() * CHAOS_MESSAGES.length)];
      pushLog(`Req #${count} → ${message}`, "error");

      if (count >= TOTAL_REQUESTS) {
        clearInterval(interval);
        pushLog(
          `${TOTAL_REQUESTS}/${TOTAL_REQUESTS} recebidas, 0 processadas com sucesso. Banco no chão.`,
          "error",
        );
        setPhase("sync-done");
      }
    }, SYNC_TICK_MS);

    return () => clearInterval(interval);
  }, [phase]);

  // Motor da fila: 2 workers consumindo em cadência
  useEffect(() => {
    if (phase !== "queue-running") return;

    const interval = setInterval(() => {
      workersRef.current = workersRef.current.map((worker) => {
        if (worker.status === "processing") return worker;
        if (queueRef.current.length === 0) return worker;

        const itemId = queueRef.current.shift()!;
        pushLog(`Worker ${worker.id} puxou o pedido #${itemId} da fila`, "info");

        const timeout = setTimeout(() => {
          workersRef.current = workersRef.current.map((w) =>
            w.id === worker.id ? { ...w, status: "idle", itemId: null } : w,
          );
          setWorkers([...workersRef.current]);
          processedRef.current += 1;
          setProcessed(processedRef.current);
          pushLog(`ACK — pedido #${itemId} processado (worker ${worker.id})`, "success");

          if (
            queueRef.current.length === 0 &&
            workersRef.current.every((w) => w.status === "idle") &&
            processedRef.current >= TOTAL_REQUESTS
          ) {
            pushLog(
              `Fila esvaziada. ${TOTAL_REQUESTS}/${TOTAL_REQUESTS} processados, banco estável o tempo todo.`,
              "success",
            );
            setPhase("queue-done");
          }
        }, WORKER_PROCESSING_MS);
        timeoutsRef.current.push(timeout);

        return { ...worker, status: "processing", itemId };
      });

      setQueue([...queueRef.current]);
      setWorkers([...workersRef.current]);
    }, QUEUE_TICK_MS);

    return () => clearInterval(interval);
  }, [phase]);

  const isRunning = phase === "sync-running" || phase === "queue-running";
  const healthColor =
    dbHealth >= 70 ? "text-emerald-400" : dbHealth >= 30 ? "text-amber-500" : "text-red-400";
  const healthBarColor =
    dbHealth >= 70 ? "bg-emerald-500" : dbHealth >= 30 ? "bg-amber-500" : "bg-red-500";

  return (
    <section
      id="simulador-fila"
      aria-label="Simulador de mensageria"
      className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6"
    >
      <SectionHeading
        eyebrow="Simulador"
        title="Por que RabbitMQ e BullMQ existem"
        description="Sistemas quebram quando muita gente bate na porta ao mesmo tempo. Veja a diferença entre tentar salvar tudo de uma vez e usar filas pra controlar a vazão."
      />

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
        <div className="flex flex-col gap-3 rounded-sm border border-zinc-800 bg-zinc-900/50 p-5">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wide text-zinc-500">
            Controles
          </h3>

          <button
            type="button"
            onClick={startSync}
            disabled={isRunning}
            className="rounded-sm border border-red-500/40 bg-red-500/10 px-4 py-2.5 font-mono text-sm font-semibold text-red-400 transition-colors hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Processar Síncrono (O Caos)
          </button>

          <button
            type="button"
            onClick={startQueue}
            disabled={isRunning}
            className="rounded-sm border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 font-mono text-sm font-semibold text-emerald-400 transition-colors hover:bg-emerald-500/20 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Usar Mensageria (RabbitMQ / BullMQ)
          </button>

          <button
            type="button"
            onClick={reset}
            disabled={phase === "idle"}
            className="rounded-sm border border-zinc-700 px-4 py-2.5 font-mono text-sm text-zinc-400 transition-colors hover:border-zinc-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Reiniciar
          </button>

          <p className="mt-1 font-mono text-xs text-zinc-500">{PHASE_LABEL[phase]}</p>

          <dl className="mt-2 space-y-1 border-t border-zinc-800 pt-3 font-mono text-xs text-zinc-500">
            <div className="flex justify-between">
              <dt>Recebidas</dt>
              <dd>{phase === "idle" ? 0 : TOTAL_REQUESTS}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Processadas</dt>
              <dd className="text-emerald-400">{processed}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Falharam</dt>
              <dd className="text-red-400">{failed}</dd>
            </div>
          </dl>
        </div>

        <div className="flex flex-col gap-4">
          <div className="rounded-sm border border-zinc-800 bg-zinc-900/50 p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wide text-zinc-500">
                Saúde do Banco de Dados
              </h3>
              <span className={`font-mono text-sm font-semibold ${healthColor}`}>
                {dbHealth}%
              </span>
            </div>
            <div className="mt-3 h-2 w-full rounded-sm bg-zinc-800">
              <div
                className={`h-2 rounded-sm transition-all duration-150 ${healthBarColor}`}
                style={{ width: `${dbHealth}%` }}
              />
            </div>
          </div>

          <div className="rounded-sm border border-zinc-800 bg-zinc-900/50 p-5">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wide text-zinc-500">
              Fila
            </h3>
            <div className="mt-3 flex min-h-8 flex-wrap gap-1">
              {queue.length === 0 ? (
                <span className="font-mono text-xs text-zinc-700">vazia</span>
              ) : (
                queue.map((id) => (
                  <span
                    key={id}
                    className="flex h-6 w-6 items-center justify-center rounded-sm border border-amber-500/30 bg-amber-500/10 font-mono text-[10px] text-amber-400"
                  >
                    {id}
                  </span>
                ))
              )}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {workers.map((worker) => (
                <div
                  key={worker.id}
                  className={`rounded-sm border p-3 font-mono text-xs transition-colors ${
                    worker.status === "processing"
                      ? "border-amber-500/50 bg-amber-500/10 text-amber-400"
                      : "border-zinc-800 text-zinc-600"
                  }`}
                >
                  <p className="font-semibold">Worker {worker.id}</p>
                  <p className="mt-1">
                    {worker.status === "processing"
                      ? `processando #${worker.itemId}`
                      : "ocioso"}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-sm border border-zinc-800 bg-zinc-950 p-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wide text-zinc-500">
              Logs
            </h3>
            <div
              ref={logPanelRef}
              className="mt-3 h-48 overflow-y-auto font-mono text-xs leading-relaxed"
            >
              {logs.length === 0 ? (
                <p className="text-zinc-700">Aguardando ação...</p>
              ) : (
                logs.map((log) => (
                  <p key={log.id} className={LOG_LEVEL_STYLES[log.level]}>
                    {log.message}
                  </p>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
