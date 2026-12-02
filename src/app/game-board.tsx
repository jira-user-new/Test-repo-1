'use client';

import { useTicTacToe } from './use-tic-tac-toe';

const cells = [
  { id: 'top-left', label: 'top left', index: 0 },
  { id: 'top-center', label: 'top center', index: 1 },
  { id: 'top-right', label: 'top right', index: 2 },
  { id: 'middle-left', label: 'middle left', index: 3 },
  { id: 'center', label: 'center', index: 4 },
  { id: 'middle-right', label: 'middle right', index: 5 },
  { id: 'bottom-left', label: 'bottom left', index: 6 },
  { id: 'bottom-center', label: 'bottom center', index: 7 },
  { id: 'bottom-right', label: 'bottom right', index: 8 },
] as const;

export default function GameBoard() {
  const { board, isFinished, nextMark, playSquare, startNewGame, status, winningLine } =
    useTicTacToe();

  return (
    <>
      <div className="rounded-control bg-muted mb-5 flex min-h-14 items-center justify-between px-4">
        <p className="text-card-foreground text-lg font-extrabold" aria-live="polite" role="status">
          {status}
        </p>
        {!isFinished && (
          <span className="bg-primary text-primary-foreground rounded-full px-3 py-1 text-sm font-bold">
            {nextMark}
          </span>
        )}
      </div>

      <div className="grid grid-cols-3 gap-3" role="group" aria-label="Tic Tac Toe board">
        {cells.map((cell) => {
          const square = board[cell.index] ?? null;
          const isWinningSquare =
            winningLine !== undefined &&
            (winningLine[0] === cell.index ||
              winningLine[1] === cell.index ||
              winningLine[2] === cell.index);

          return (
            <button
              key={cell.id}
              type="button"
              className={`rounded-control hover:border-secondary hover:bg-muted focus-visible:ring-ring focus-visible:ring-offset-card aspect-square min-h-20 border text-4xl font-extrabold transition duration-150 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-[0.98] disabled:cursor-default disabled:hover:translate-y-0 sm:text-5xl ${
                isWinningSquare
                  ? 'border-success bg-success/15 text-success'
                  : square === 'X'
                    ? 'border-border bg-muted text-secondary'
                    : square === 'O'
                      ? 'border-border bg-muted text-accent'
                      : 'border-border bg-background text-card-foreground'
              }`}
              aria-label={`${cell.label} square${square ? `, ${square}` : ', empty'}`}
              aria-pressed={square !== null}
              disabled={square !== null || isFinished}
              onClick={() => playSquare(cell.index)}
            >
              {square}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className="rounded-control bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring focus-visible:ring-offset-card mt-6 min-h-12 w-full px-5 py-3 text-base font-extrabold transition focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-[0.98]"
        onClick={startNewGame}
      >
        New game
      </button>
    </>
  );
}
