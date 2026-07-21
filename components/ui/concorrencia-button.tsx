"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

const STATUS_STYLES: Record<Status, string> = {
  idle: "border-zinc-700 text-zinc-200 hover:border-zinc-500",
  loading: "border-zinc-700 text-zinc-500",
  success: "border-emerald-500 bg-emerald-500/10 text-emerald-400",
  error: "border-red-500 bg-red-500/10 text-red-400",
};

export function ConcorrenciaButton() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string | null>(null);

  async function handleClick() {
    setStatus("loading");
    setMessage(null);

    try {
      const response = await fetch("/api/concorrencia", { method: "POST" });
      const data: { message: string } = await response.json();
      setStatus(response.ok ? "success" : "error");
      setMessage(data.message);
    } catch {
      setStatus("error");
      setMessage("Deu ruim de verdade — nem o bot, foi a rede mesmo.");
    }
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <button
        type="button"
        onClick={handleClick}
        disabled={status === "loading"}
        className={`rounded-sm border px-5 py-2.5 font-mono text-sm font-semibold transition-colors disabled:cursor-not-allowed ${STATUS_STYLES[status]}`}
      >
        {status === "loading"
          ? "Disputando o lock..."
          : "Tente roubar minha poltrona de cinema"}
      </button>

      {message && (
        <p
          className={`max-w-sm text-sm leading-relaxed ${
            status === "success" ? "text-emerald-400" : "text-red-400"
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
