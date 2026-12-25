import { ChevronLeftCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TopNavProps {
  children?: React.ReactNode;
  wording?: string;
  variant?: 'primary' | 'surface';
  className?: string;
  onBack?: () => void;
}

const variantStyles = {
  primary: 'bg-primary text-black',
  surface: 'bg-white text-black',
};

export default function TopNav({
  children,
  wording,
  variant = 'primary',
  className,
  onBack,
}: TopNavProps) {
  const backIcon = (
    <ChevronLeftCircle fill='#000' className='text-primary' size={42} />
  );

  return (
    <nav
      className={cn(
        'p-2 rounded-full flex items-center gap-4',
        variantStyles[variant],
        className
      )}
    >
      {children ?? (
        <>
          {onBack ? (
            <button
              type='button'
              onClick={onBack}
              aria-label='Kembali'
              className='shrink-0 rounded-full transition-opacity hover:opacity-80 cursor-pointer'
            >
              {backIcon}
            </button>
          ) : (
            backIcon
          )}
          <p className='text-xl text-black font-semibold'>{wording}</p>
        </>
      )}
    </nav>
  );
}
