export function CaseStudyHighlight({
  eyebrow,
  children,
}: {
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <div className="my-8 rounded-sm border border-amber-500/30 bg-amber-500/[0.04] p-6 sm:p-8">
      <p className="font-mono text-xs font-semibold uppercase tracking-wide text-amber-500">
        {eyebrow}
      </p>
      <div className="mt-4 [&>:first-child]:mt-0 [&>:last-child]:mb-0">
        {children}
      </div>
    </div>
  );
}
