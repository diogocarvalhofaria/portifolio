export function CodeBlock({ code }: { code: string }) {
  return (
    <pre className="not-prose overflow-x-auto rounded-sm border border-zinc-800 bg-zinc-900 p-4 text-sm leading-relaxed">
      <code className="font-mono text-zinc-300">{code}</code>
    </pre>
  );
}
