import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface NumberStepperProps {
  value: number;
  displayValue: string;
  min?: number;
  max?: number;
  step?: number;
  label: string;
  onChange: (nextValue: number) => void;
  valueClassName?: string;
}

export default function NumberStepper({
  value,
  displayValue,
  min = -Infinity,
  max = Infinity,
  step = 1,
  label,
  onChange,
  valueClassName,
}: NumberStepperProps) {
  const canDecrement = value > min;
  const canIncrement = value < max;

  const handleDecrement = () => {
    if (!canDecrement) return;
    const next = Math.max(min, Number((value - step).toFixed(2)));
    onChange(next);
  };

  const handleIncrement = () => {
    if (!canIncrement) return;
    const next = Math.min(max, Number((value + step).toFixed(2)));
    onChange(next);
  };

  return (
    <div className='bg-muted rounded-[20px] px-3 py-2 flex items-center justify-center gap-2 shrink-0'>
      <button
        type='button'
        onClick={handleDecrement}
        disabled={!canDecrement}
        aria-label={`Kurangi ${label}`}
        className='p-0.5 text-foreground transition-opacity hover:opacity-75 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed'
      >
        <ChevronLeft className='size-4' />
      </button>

      <span
        className={cn(
          'min-w-10 rounded-[20px] bg-accent px-3 py-0.5 text-center text-sm font-medium tabular-nums text-foreground',
          valueClassName
        )}
      >
        {displayValue}
      </span>

      <button
        type='button'
        onClick={handleIncrement}
        disabled={!canIncrement}
        aria-label={`Tambah ${label}`}
        className='p-0.5 text-foreground transition-opacity hover:opacity-75 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed'
      >
        <ChevronRight className='size-4' />
      </button>
    </div>
  );
}
