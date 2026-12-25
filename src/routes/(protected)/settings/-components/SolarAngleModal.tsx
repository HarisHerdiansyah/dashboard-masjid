import { useEffect } from 'react';
import { CALCULATION_METHODS } from './calculationMethods';

interface SolarAngleModalProps {
  open: boolean;
  onClose: () => void;
}

const formatAngle = (angle: number) => `${angle}°`;

export default function SolarAngleModal({
  open,
  onClose,
}: SolarAngleModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-labelledby='solar-angle-modal-title'
      onClick={onClose}
      className='fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs cursor-pointer'
    >
      <div className='w-full max-w-[341px] max-h-[90vh] overflow-y-auto flex flex-col items-center gap-5'>
        <div className='w-full rounded-[20px] bg-primary-foreground px-4 py-5 space-y-5'>
          <div className='space-y-1'>
            <h2
              id='solar-angle-modal-title'
              className='text-lg font-semibold leading-none text-foreground'
            >
              Sudut Matahari Subuh &amp; Isya
            </h2>
            <p className='text-[11px] leading-snug text-foreground/90'>
              Berdasarkan metode perhitungan yang dipilih
            </p>
          </div>

          <div className='space-y-2.5'>
            <div className='bg-primary rounded-[30px] flex items-center gap-2.5'>
              <div className='flex-1 px-4 py-2.5 text-sm font-medium leading-none text-primary-foreground'>
                Kriteria
              </div>
              <div className='w-16 h-[42px] flex flex-col items-center justify-center text-xs font-medium leading-none text-primary-foreground text-center shrink-0'>
                <span>hm</span>
                <span>subuh</span>
              </div>
              <div className='w-16 h-[42px] flex flex-col items-center justify-center text-xs font-medium leading-none text-primary-foreground text-center shrink-0'>
                <span>hm</span>
                <span>Isya</span>
              </div>
            </div>

            {CALCULATION_METHODS.map((method) => (
              <div key={method.id} className='flex items-stretch gap-2.5'>
                <div className='flex-1 min-w-0 rounded-[20px] bg-muted px-4 py-2.5 flex items-center'>
                  <p className='text-xs font-medium leading-tight text-foreground'>
                    {method.label}
                  </p>
                </div>
                <div className='w-16 min-h-[42px] rounded-[20px] bg-accent flex items-center justify-center shrink-0'>
                  <span className='text-sm font-medium tabular-nums text-foreground'>
                    {formatAngle(method.subuhAngle)}
                  </span>
                </div>
                <div className='w-16 min-h-[42px] rounded-[20px] bg-accent flex items-center justify-center shrink-0'>
                  <span className='text-sm font-medium tabular-nums text-foreground'>
                    {formatAngle(method.isyaAngle)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className='text-xs font-medium text-foreground text-center'>
          Sentuh di mana saja untuk menutup
        </p>
      </div>
    </div>
  );
}
