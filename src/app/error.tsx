'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-cream)]">
      <div className="text-center p-8 max-w-md">
        <div className="text-6xl mb-4">⚠️</div>
        <h1 className="text-2xl font-black text-[var(--color-ink)] mb-2">משהו השתבש</h1>
        <p className="text-[var(--color-graphite-light)] mb-6">
          אירעה שגיאה בלתי צפויה. אנא נסה שוב או חזור לדף הבית.
        </p>
        <button
          onClick={unstable_retry}
          className="px-6 py-3 bg-[var(--color-red)] text-white font-bold rounded-lg hover:opacity-90 transition-opacity"
        >
          נסה שוב
        </button>
      </div>
    </div>
  );
}
