import { LoadingSpinner } from '@/components/shared/LoadingSpinner';

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-cream)]">
      <LoadingSpinner size="lg" />
    </div>
  );
}
