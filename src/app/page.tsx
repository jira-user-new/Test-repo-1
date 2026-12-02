'use client';

import { useState } from 'react';

const numberFormatter = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 12,
});

export default function Home() {
  const [firstNumber, setFirstNumber] = useState('');
  const [secondNumber, setSecondNumber] = useState('');
  const hasBothNumbers = firstNumber !== '' && secondNumber !== '';
  const sum = hasBothNumbers ? Number(firstNumber) + Number(secondNumber) : null;
  const hasValidSum = sum !== null && Number.isFinite(sum);

  function clearNumbers() {
    setFirstNumber('');
    setSecondNumber('');
  }

  return (
    <main className="flex min-h-svh items-center justify-center px-4 py-12 sm:px-8">
      <section className="rounded-container border-border bg-card w-full max-w-2xl border p-6 shadow-sm motion-safe:animate-[fade-in_250ms_ease-out_both] sm:p-8">
        <header className="mb-8 flex items-start justify-between gap-4">
          <div>
            <h1 className="font-heading text-card-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
              Addition calculator
            </h1>
            <p className="text-muted-foreground mt-2 text-base">
              Enter two numbers to see their sum.
            </p>
          </div>
          <button
            className="rounded-control text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-ring min-h-11 shrink-0 px-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
            disabled={!firstNumber && !secondNumber}
            onClick={clearNumbers}
            type="button"
          >
            Clear
          </button>
        </header>

        <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3 sm:gap-5">
          <div className="min-w-0">
            <label
              className="text-muted-foreground mb-2 block text-sm font-medium"
              htmlFor="first-number"
            >
              First number
            </label>
            <input
              autoComplete="off"
              className="rounded-control border-border bg-background text-foreground placeholder:text-muted-foreground/60 focus-visible:border-ring focus-visible:outline-ring min-h-16 w-full min-w-0 border px-3 text-right text-2xl font-medium tabular-nums transition-colors duration-150 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 sm:px-4 sm:text-3xl"
              id="first-number"
              inputMode="decimal"
              onChange={(event) => setFirstNumber(event.target.value)}
              placeholder="0"
              step="any"
              type="number"
              value={firstNumber}
            />
          </div>

          <span aria-hidden="true" className="text-muted-foreground mb-4 text-2xl font-light">
            +
          </span>

          <div className="min-w-0">
            <label
              className="text-muted-foreground mb-2 block text-sm font-medium"
              htmlFor="second-number"
            >
              Second number
            </label>
            <input
              autoComplete="off"
              className="rounded-control border-border bg-background text-foreground placeholder:text-muted-foreground/60 focus-visible:border-ring focus-visible:outline-ring min-h-16 w-full min-w-0 border px-3 text-right text-2xl font-medium tabular-nums transition-colors duration-150 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 sm:px-4 sm:text-3xl"
              id="second-number"
              inputMode="decimal"
              onChange={(event) => setSecondNumber(event.target.value)}
              placeholder="0"
              step="any"
              type="number"
              value={secondNumber}
            />
          </div>
        </div>

        <div className="border-border mt-8 border-t pt-6">
          <p className="text-muted-foreground text-sm font-medium">Sum</p>
          <output
            aria-live="polite"
            className="font-heading text-foreground mt-2 block min-h-16 text-5xl font-semibold tracking-tight break-all tabular-nums sm:text-5xl"
          >
            {hasValidSum ? numberFormatter.format(sum) : hasBothNumbers ? 'Out of range' : '—'}
          </output>
          <p className="text-muted-foreground mt-3 text-base" role="status">
            {hasValidSum
              ? `${numberFormatter.format(Number(firstNumber))} + ${numberFormatter.format(Number(secondNumber))} = ${numberFormatter.format(sum)}`
              : hasBothNumbers
                ? 'That result is too large to display.'
                : 'Add both numbers to calculate.'}
          </p>
        </div>
      </section>
    </main>
  );
}
