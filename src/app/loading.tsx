export default function Loading() {
  return (
    <main
      aria-label="Loading addition calculator"
      className="flex min-h-svh items-center justify-center px-4 py-12"
      role="status"
    >
      <div className="rounded-container border-border bg-card w-full max-w-3xl animate-pulse border p-6 sm:p-8">
        <div className="rounded-control bg-muted h-8 w-64 max-w-full" />
        <div className="mt-8 grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
          <div className="rounded-control bg-muted h-16" />
          <div className="bg-muted mx-auto h-8 w-8 rounded-full" />
          <div className="rounded-control bg-muted h-16" />
        </div>
        <div className="rounded-control bg-muted mt-8 h-32" />
      </div>
    </main>
  );
}
