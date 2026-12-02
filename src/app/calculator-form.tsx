'use client';

import { useAddition } from './use-addition';

export default function CalculatorForm() {
  const {
    error,
    firstNumber,
    handleSubmit,
    secondNumber,
    sum,
    updateFirstNumber,
    updateSecondNumber,
  } = useAddition();

  const formattedSum =
    sum === null
      ? null
      : new Intl.NumberFormat('en-US', { maximumSignificantDigits: 15 }).format(sum);

  return (
    <div className="space-y-6">
      <form className="space-y-6" noValidate onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-[1fr_auto_1fr]">
          <div className="space-y-2">
            <label className="text-foreground block text-base font-medium" htmlFor="firstNumber">
              First number
            </label>
            <input
              aria-describedby={error ? 'calculator-error' : undefined}
              aria-invalid={error?.fields === 'both' || error?.fields === 'first'}
              autoComplete="off"
              className="rounded-control bg-background text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/30 min-h-12 w-full border px-3 text-base transition-[border-color,box-shadow] duration-150 outline-none focus-visible:ring-2"
              id="firstNumber"
              inputMode="decimal"
              name="firstNumber"
              onChange={(event) => updateFirstNumber(event.target.value)}
              placeholder="e.g. 12"
              step="any"
              type="number"
              value={firstNumber}
            />
          </div>
          <span
            aria-hidden="true"
            className="text-muted-foreground hidden pb-3 text-2xl font-medium sm:block"
          >
            +
          </span>
          <div className="space-y-2">
            <label className="text-foreground block text-base font-medium" htmlFor="secondNumber">
              Second number
            </label>
            <input
              aria-describedby={error ? 'calculator-error' : undefined}
              aria-invalid={error?.fields === 'both' || error?.fields === 'second'}
              autoComplete="off"
              className="rounded-control bg-background text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/30 min-h-12 w-full border px-3 text-base transition-[border-color,box-shadow] duration-150 outline-none focus-visible:ring-2"
              id="secondNumber"
              inputMode="decimal"
              name="secondNumber"
              onChange={(event) => updateSecondNumber(event.target.value)}
              placeholder="e.g. 30"
              step="any"
              type="number"
              value={secondNumber}
            />
          </div>
        </div>

        {error && (
          <p className="text-destructive text-base" id="calculator-error" role="alert">
            {error.message}
          </p>
        )}

        <button
          className="rounded-control bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:outline-ring min-h-12 w-full px-5 text-base font-semibold transition duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98]"
          type="submit"
        >
          Add numbers
        </button>
      </form>

      <div aria-live="polite" className="rounded-container bg-muted/50 border px-5 py-4">
        <p className="text-muted-foreground text-base font-medium">Sum</p>
        {formattedSum === null ? (
          <p className="text-muted-foreground mt-1 text-base">Your answer will appear here.</p>
        ) : (
          <output className="font-heading text-foreground mt-1 block text-3xl font-semibold tracking-tight break-words">
            {formattedSum}
          </output>
        )}
      </div>
    </div>
  );
}
