import { cn } from '@/lib/utils';
import { ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export type FrequencyOption = 'Harian' | 'Mingguan' | 'Bulanan' | 'Tahunan';

const FREQUENCY_OPTIONS: FrequencyOption[] = [
  'Harian',
  'Mingguan',
  'Bulanan',
  'Tahunan',
];

interface FrequencyDropdownProps {
  value: FrequencyOption;
  onChange: (value: FrequencyOption) => void;
}

export default function FrequencyDropdown({
  value,
  onChange,
}: FrequencyDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleMouseDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className='relative'>
      <button
        type='button'
        onClick={() => setOpen((prev) => !prev)}
        className='w-full bg-muted py-3 px-4 rounded-lg flex items-center justify-between text-sm text-foreground cursor-pointer'
      >
        <span>{value}</span>
        <ChevronDown size={20} className='shrink-0' />
      </button>

      {open && (
        <div className='absolute top-0 inset-x-0 z-20 bg-muted rounded-lg overflow-hidden shadow-lg'>
          <button
            type='button'
            onClick={() => setOpen(false)}
            className='w-full py-3 px-4 flex items-center justify-between text-sm text-foreground cursor-pointer'
          >
            <span>{value}</span>
            <ChevronDown size={20} className='shrink-0' />
          </button>

          <div>
            {FREQUENCY_OPTIONS.map((option) => (
              <button
                key={option}
                type='button'
                onClick={() => {
                  onChange(option);
                  setOpen(false);
                }}
                className={cn(
                  'w-full text-left py-2.5 px-4 text-sm text-foreground transition-colors hover:bg-accent/70 cursor-pointer',
                  option === value && 'bg-accent'
                )}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
