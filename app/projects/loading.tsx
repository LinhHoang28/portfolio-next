export default function ProjectsLoading() {
  return (
    <main
      aria-label="Đang tải danh sách dự án"
      className="mx-auto max-w-5xl space-y-8 px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="space-y-3 border-b pb-6">
        <div className="h-3 w-16 animate-pulse rounded bg-muted" />
        <div className="h-9 w-36 animate-pulse rounded bg-muted" />
        <div className="h-4 w-72 animate-pulse rounded bg-muted/80" />
      </div>

      <div className="flex gap-2">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="h-7 w-16 animate-pulse rounded-lg bg-muted"
          />
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: 2 }).map((_, idx) => (
          <div
            key={idx}
            className="h-44 animate-pulse rounded-xl border bg-card/60 p-4"
          />
        ))}
      </div>
    </main>
  );
}
