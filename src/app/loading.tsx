export default function Loading() {
  return (
    <main
      aria-busy="true"
      className="mx-auto flex min-h-screen w-full max-w-xl flex-col justify-center px-6 py-12 sm:px-8"
    >
      <section
        aria-label="Loading addition calculator"
        className="rounded-container border-border bg-card space-y-6 border p-6 shadow-sm sm:p-8"
      >
        <p className="sr-only" role="status">
          Loading addition calculator
        </p>
        <div className="rounded-control bg-muted h-9 w-3/4 animate-pulse" />
        <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-[1fr_auto_1fr]">
          <div className="space-y-2">
            <div className="rounded-control bg-muted h-6 w-28 animate-pulse" />
            <div className="rounded-control bg-muted h-12 animate-pulse" />
          </div>
          <div className="hidden h-12 w-4 sm:block" />
          <div className="space-y-2">
            <div className="rounded-control bg-muted h-6 w-28 animate-pulse" />
            <div className="rounded-control bg-muted h-12 animate-pulse" />
          </div>
        </div>
        <div className="rounded-control bg-muted h-12 animate-pulse" />
      </section>
    </main>
  );
}
