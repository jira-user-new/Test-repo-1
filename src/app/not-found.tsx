import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col justify-center px-6 py-12 sm:px-8">
      <section className="rounded-container border-border bg-card space-y-4 border p-6 shadow-sm sm:p-8">
        <h1 className="font-heading text-foreground text-3xl font-semibold tracking-tight text-balance">
          Page not found
        </h1>
        <p className="text-muted-foreground text-base text-pretty">
          The page you requested doesn’t exist.
        </p>
        <Link
          className="rounded-control bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:outline-ring inline-flex min-h-12 items-center px-5 text-base font-semibold transition duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98]"
          href="/"
        >
          Back to calculator
        </Link>
      </section>
    </main>
  );
}
