'use client';

export default function ErrorPage({
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <section className="rounded-container border-border bg-card w-full max-w-md border p-8 text-center">
        <h1 className="font-heading text-card-foreground text-3xl font-extrabold">
          Something went wrong
        </h1>
        <p className="text-muted-foreground mt-3 text-base">The game could not load. Try again.</p>
        <button
          type="button"
          className="rounded-control bg-primary text-primary-foreground focus-visible:ring-ring focus-visible:ring-offset-card mt-6 min-h-12 px-5 py-3 font-bold focus-visible:ring-2 focus-visible:ring-offset-2"
          onClick={() => retry()}
        >
          Try again
        </button>
      </section>
    </main>
  );
}
