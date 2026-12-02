import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <section className="rounded-container border-border bg-card w-full max-w-md border p-8 text-center">
        <h1 className="font-heading text-card-foreground text-3xl font-extrabold">
          Game not found
        </h1>
        <p className="text-muted-foreground mt-3 text-base">Let’s get you back to the board.</p>
        <Link
          className="rounded-control bg-primary text-primary-foreground focus-visible:ring-ring focus-visible:ring-offset-card mt-6 inline-flex min-h-12 items-center px-5 py-3 font-bold focus-visible:ring-2 focus-visible:ring-offset-2"
          href="/"
        >
          Play Tic Tac Toe
        </Link>
      </section>
    </main>
  );
}
