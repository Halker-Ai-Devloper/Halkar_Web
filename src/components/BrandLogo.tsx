import { cn } from '../lib/utils.ts';

interface BrandLogoProps {
  compact?: boolean;
  size?: 'sm' | 'md' | 'lg';
  iconOnly?: boolean;
  glowPulse?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'h-8 w-8 rounded-lg',
  md: 'h-9 w-9 rounded-xl',
  lg: 'h-12 w-12 rounded-2xl',
};

export function BrandLogo({
  compact = false,
  size = 'md',
  iconOnly = false,
  glowPulse = false,
  className,
}: BrandLogoProps) {
  return (
    <span className={cn('group/logo inline-flex items-center gap-2.5 whitespace-nowrap shrink-0', className)}>
      <span className="relative inline-flex shrink-0 items-center justify-center">
        {glowPulse && (
          <span
            aria-hidden="true"
            className={cn(
              'logo-glow-pulse pointer-events-none absolute -inset-1 blur-md bg-gradient-to-tr from-[#3BE300]/80 via-[#8CFF57]/70 to-[#27C200]/80 dark:from-[#4DFF14]/90 dark:via-[#A4FF7A]/80 dark:to-[#3BE300]/85',
              SIZE_CLASSES[size]
            )}
          />
        )}
        <span
          className={cn(
            'relative inline-flex items-center justify-center overflow-hidden bg-black ring-1 transition-all duration-300 shrink-0',
            glowPulse
              ? 'ring-[#4DFF14]/55 shadow-[0_0_16px_rgba(77,255,20,0.35)] group-hover/logo:ring-[#8CFF57]/90 group-hover/logo:shadow-[0_0_26px_rgba(77,255,20,0.62)]'
              : 'ring-slate-900/10 dark:ring-[#4DFF14]/25 shadow-[0_2px_12px_rgba(77,255,20,0.2)]',
            SIZE_CLASSES[size]
          )}
        >
          <img
            src="/assets/aistudio/Logo_27627a03.png"
            alt="HALKAR AI DEVELOPERS logo"
            className="h-full w-full object-cover scale-[1.55] select-none transition-transform duration-300 group-hover/logo:scale-[1.62]"
            draggable={false}
          />
        </span>
      </span>
      {!iconOnly && (
        <span className="font-display font-bold tracking-tight text-slate-900 dark:text-white text-[15px] leading-none transition-colors duration-200 group-hover/logo:text-[#1D7E00] dark:group-hover/logo:text-[#5BFF24]">
          {compact ? 'HALKAR AI' : 'HALKAR AI DEVELOPERS'}
        </span>
      )}
    </span>
  );
}
