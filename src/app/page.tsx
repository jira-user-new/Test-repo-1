import CalculatorForm from './calculator-form';

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col justify-center px-6 py-12 sm:px-8">
      <section className="rounded-container border-border bg-card border p-6 shadow-sm motion-safe:animate-[calculator-in_240ms_ease-out_both] motion-reduce:animate-none sm:p-8">
        <div className="mb-8 space-y-2">
          <h1 className="font-heading text-foreground text-4xl font-semibold tracking-tight text-balance">
            Add two numbers
          </h1>
          <p className="text-muted-foreground text-base text-pretty">
            Enter your numbers to get their sum.
          </p>
        </div>
        <CalculatorForm />
      </section>
    </main>
  );
}
