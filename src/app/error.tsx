'use client';

import { useEffect } from 'react';

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col justify-center px-6 py-12 sm:px-8">
      <section className="rounded-container border-border bg-card space-y-4 border p-6 shadow-sm sm:p-8">
        <h1 className="font-heading text-foreground text-3xl font-semibold tracking-tight text-balance">
          The calculator ran into a problem
        </h1>
        <p className="text-muted-foreground text-base text-pretty">
          Please try again. Your numbers haven’t been saved.
        </p>
        <button
          className="rounded-control bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:outline-ring min-h-12 px-5 text-base font-semibold transition duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98]"
          onClick={reset}
          type="button"
        >
          Try again
        </button>
      </section>
    </main>
  );
}
