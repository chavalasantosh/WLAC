import { cn } from '../../utils/cn';

interface BadgeProps {
  label: string;
  color?: string;
  glow?: boolean;
  className?: string;
}

export default function Badge({ label, color = '#71717a', glow, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'badge',
        glow && 'anim-glow',
        className,
      )}
      style={{
        color,
        backgroundColor: `${color}15`,
        border: `1px solid ${color}25`,
      }}
    >
      {label}
    </span>
  );
}
