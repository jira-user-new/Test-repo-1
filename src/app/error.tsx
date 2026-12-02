'use client';

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="flex min-h-svh items-center justify-center px-4 py-12">
      <section className="rounded-container border-border bg-card w-full max-w-lg border p-8 text-center">
        <h1 className="font-heading text-card-foreground text-2xl font-semibold">
          Calculator unavailable
        </h1>
        <p className="text-muted-foreground mt-3 text-base">
          Something went wrong. Try loading the calculator again.
        </p>
        <button
          className="rounded-control bg-primary text-primary-foreground focus-visible:outline-ring mt-6 min-h-11 px-5 text-sm font-medium transition-colors duration-150 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2"
          onClick={reset}
          type="button"
        >
          Try again
        </button>
      </section>
    </main>
  );
}
