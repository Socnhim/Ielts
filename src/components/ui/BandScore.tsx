'use client';

import { cn } from '@/lib/utils';
import { formatBand, getBandColor, getBandBgColor } from '@/lib/utils';

interface BandScoreProps {
  band: number;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  label?: string;
  className?: string;
}

export default function BandScore({ band, size = 'md', label, className }: BandScoreProps) {
  const sizeClasses = {
    sm: 'w-10 h-10 text-sm',
    md: 'w-14 h-14 text-lg',
    lg: 'w-20 h-20 text-2xl',
    xl: 'w-28 h-28 text-4xl',
  };

  return (
    <div className={cn('flex flex-col items-center gap-1', className)}>
      <div
        className={cn(
          'flex items-center justify-center rounded-full border-2 font-bold',
          sizeClasses[size],
          getBandBgColor(band),
          getBandColor(band)
        )}
      >
        {formatBand(band)}
      </div>
      {label && <span className="text-xs text-gray-500 font-medium">{label}</span>}
    </div>
  );
}
