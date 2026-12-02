'use client';

import { useState } from 'react';

type Mark = 'X' | 'O';
type Square = Mark | null;

const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
] as const;

export function useTicTacToe() {
  const [board, setBoard] = useState<Square[]>(Array(9).fill(null));
  const [nextMark, setNextMark] = useState<Mark>('X');
  const winningLine = winningLines.find(([first, second, third]) => {
    const mark = board[first];
    return mark !== null && mark !== undefined && mark === board[second] && mark === board[third];
  });
  const winner = winningLine ? (board[winningLine[0]] ?? null) : null;
  const isDraw = winner === null && board.every((square) => square !== null);
  const isFinished = winner !== null || isDraw;
  const status = winner ? `${winner} wins!` : isDraw ? "It's a draw!" : `${nextMark}'s turn`;

  function playSquare(index: number) {
    if (board[index] !== null || isFinished) return;

    const nextBoard = [...board];
    nextBoard[index] = nextMark;
    setBoard(nextBoard);
    setNextMark(nextMark === 'X' ? 'O' : 'X');
  }

  function startNewGame() {
    setBoard(Array(9).fill(null));
    setNextMark('X');
  }

  return {
    board,
    isFinished,
    nextMark,
    playSquare,
    startNewGame,
    status,
    winningLine,
  };
}
