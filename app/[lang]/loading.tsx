export default function LangLoading() {
  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
      <div className="space-y-3 border-b border-border pb-6">
        <div className="h-9 w-56 animate-pulse rounded bg-muted" />
        <div className="h-5 w-full max-w-xl animate-pulse rounded bg-muted/80" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: 2 }).map((_, idx) => (
          <div
            key={idx}
            className="h-56 animate-pulse rounded-xl border border-border bg-card/60 p-5"
          />
        ))}
      </div>
    </main>
  );
}
