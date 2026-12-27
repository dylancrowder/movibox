function SkeletonBlock({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-md bg-muted motion-reduce:animate-none ${className}`}
    />
  );
}

export default function Loading() {
  return (
    <main aria-busy="true" className="min-h-screen">
      <p className="sr-only" role="status" aria-live="polite">
        Cargando contenido...
      </p>

      <section className="flex min-h-[65svh] items-center bg-primary px-5 py-20 sm:px-8">
        <div className="mx-auto w-full max-w-7xl space-y-6">
          <SkeletonBlock className="h-10 w-4/5 max-w-2xl bg-white/20 sm:h-14" />
          <SkeletonBlock className="h-5 w-3/5 max-w-lg bg-white/20" />
          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <SkeletonBlock className="h-12 w-full max-w-56 rounded-full bg-white/20" />
            <SkeletonBlock className="h-12 w-full max-w-40 rounded-full bg-white/20" />
          </div>
        </div>
      </section>

      <section className="mx-auto w-[90%] max-w-7xl space-y-8 py-14 md:py-20">
        <div className="space-y-3">
          <SkeletonBlock className="h-8 w-2/5 max-w-sm" />
          <SkeletonBlock className="h-4 w-3/5 max-w-xl" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="overflow-hidden rounded-xl border border-border bg-card p-4"
            >
              <SkeletonBlock className="h-40 w-full" />
              <SkeletonBlock className="mt-5 h-6 w-3/5" />
              <SkeletonBlock className="mt-3 h-4 w-full" />
              <SkeletonBlock className="mt-2 h-4 w-4/5" />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-muted/40">
        <div className="mx-auto grid w-[90%] max-w-7xl gap-10 py-14 md:grid-cols-2 md:py-20">
          <SkeletonBlock className="min-h-56 w-full rounded-xl" />
          <div className="space-y-4">
            <SkeletonBlock className="h-8 w-4/5 max-w-md" />
            <SkeletonBlock className="h-4 w-full" />
            <SkeletonBlock className="h-4 w-5/6" />
            <SkeletonBlock className="mt-6 h-12 w-48 rounded-full" />
          </div>
        </div>
      </section>

      <section className="mx-auto w-[90%] max-w-7xl space-y-8 py-14 md:py-20">
        <SkeletonBlock className="mx-auto h-8 w-2/5 max-w-sm" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="space-y-4 rounded-xl border border-border bg-card p-6"
            >
              <SkeletonBlock className="h-5 w-2/5" />
              <SkeletonBlock className="h-4 w-full" />
              <SkeletonBlock className="h-4 w-5/6" />
              <SkeletonBlock className="h-4 w-3/4" />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
