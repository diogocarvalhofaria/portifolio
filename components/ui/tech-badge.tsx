export function TechBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-sm border border-zinc-800 bg-zinc-900 px-3 py-1 font-mono text-xs font-medium text-zinc-300">
      {label}
    </span>
  );
}
