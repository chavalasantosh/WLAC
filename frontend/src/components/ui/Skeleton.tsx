import { cn } from '../../utils/cn';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'rect' | 'circle';
}

export default function Skeleton({ className, variant = 'text' }: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-pulse rounded',
        variant === 'text' && 'h-4 w-full rounded bg-zinc-800',
        variant === 'rect' && 'h-32 w-full rounded-lg bg-zinc-800',
        variant === 'circle' && 'h-10 w-10 rounded-full bg-zinc-800',
        className,
      )}
      style={{
        background: 'linear-gradient(90deg, #18181b 25%, #27272a 50%, #18181b 75%)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.5s ease-in-out infinite',
      }}
    />
  );
}
