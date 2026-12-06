'use client';

import dynamic from 'next/dynamic';

function SignalSandboxSkeleton() {
  return (
    <div
      aria-busy="true"
      className="min-h-[460px] rounded-2xl border bg-card p-5 text-card-foreground sm:min-h-[440px] sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="space-y-2">
          <div className="h-3.5 w-44 animate-pulse rounded bg-muted" />
          <div className="h-5 w-72 animate-pulse rounded bg-muted" />
        </div>
        <div className="h-6 w-36 animate-pulse rounded-full bg-muted" />
      </div>
      <div className="mt-4 h-56 w-full animate-pulse rounded-xl border bg-muted/40 sm:h-68" />
      <div className="mt-5 grid gap-4 border-t pt-4 sm:grid-cols-2 lg:grid-cols-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-10 animate-pulse rounded bg-muted/60" />
        ))}
      </div>
    </div>
  );
}

const DynamicSignalSandbox = dynamic(
  () =>
    import('@/components/signal-lab/signal-sandbox').then(
      (mod) => mod.SignalSandbox,
    ),
  {
    ssr: false,
    loading: () => <SignalSandboxSkeleton />,
  },
);

export function SignalSandboxDynamic() {
  return <DynamicSignalSandbox />;
}
