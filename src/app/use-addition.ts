'use client';

import { useState, type FormEvent } from 'react';

interface ValidationError {
  fields: 'both' | 'first' | 'second';
  message: string;
}

export function useAddition() {
  const [firstNumber, setFirstNumber] = useState('');
  const [secondNumber, setSecondNumber] = useState('');
  const [sum, setSum] = useState<number | null>(null);
  const [error, setError] = useState<ValidationError | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const firstValue = String(formData.get('firstNumber') ?? '').trim();
    const secondValue = String(formData.get('secondNumber') ?? '').trim();
    const first = Number(firstValue);
    const second = Number(secondValue);

    if (!firstValue || !secondValue || !Number.isFinite(first) || !Number.isFinite(second)) {
      const firstInvalid = !firstValue || !Number.isFinite(first);
      const secondInvalid = !secondValue || !Number.isFinite(second);
      const fields = firstInvalid && secondInvalid ? 'both' : firstInvalid ? 'first' : 'second';

      setSum(null);
      setError({ fields, message: 'Enter a valid number in both fields.' });
      return;
    }

    const result = first + second;
    if (!Number.isFinite(result)) {
      setSum(null);
      setError({ fields: 'both', message: 'Those numbers are too large to add.' });
      return;
    }

    setError(null);
    setSum(result);
  }

  function updateFirstNumber(value: string) {
    setFirstNumber(value);
    setSum(null);
    setError(null);
  }

  function updateSecondNumber(value: string) {
    setSecondNumber(value);
    setSum(null);
    setError(null);
  }

  return {
    error,
    firstNumber,
    handleSubmit,
    secondNumber,
    sum,
    updateFirstNumber,
    updateSecondNumber,
  };
}
