import { type HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'destructive' | 'outline';
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', ...props }, ref) => (
    <span
      ref={ref}
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium tracking-wide',
        {
          'bg-blue-600/15 text-blue-400 ring-1 ring-inset ring-blue-600/30': variant === 'default',
          'bg-emerald-600/15 text-emerald-400 ring-1 ring-inset ring-emerald-600/30': variant === 'success',
          'bg-amber-600/15 text-amber-400 ring-1 ring-inset ring-amber-600/30': variant === 'warning',
          'bg-red-600/15 text-red-400 ring-1 ring-inset ring-red-600/30': variant === 'destructive',
          'bg-transparent text-slate-400 ring-1 ring-inset ring-slate-700': variant === 'outline',
        },
        className,
      )}
      {...props}
    />
  ),
);
Badge.displayName = 'Badge';

export { Badge };
