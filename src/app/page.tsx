import GameBoard from './game-board';

export default function Home() {
  return (
    <main className="game-enter flex min-h-screen items-center justify-center px-4 py-10 sm:px-6">
      <section className="rounded-container border-border bg-card shadow-primary/10 w-full max-w-md border p-6 shadow-xl sm:p-8">
        <header className="mb-8 text-center">
          <p className="text-secondary mb-2 text-sm font-bold tracking-[0.2em] uppercase">
            Two players · one board
          </p>
          <h1 className="font-heading text-card-foreground text-4xl font-extrabold tracking-tight sm:text-5xl">
            Tic Tac Toe
          </h1>
          <p className="text-muted-foreground mt-3 text-base">Take turns. Make your line.</p>
        </header>
        <GameBoard />
      </section>
    </main>
  );
}
