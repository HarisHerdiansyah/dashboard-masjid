import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { GripVertical } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export default function TextCard() {
  const [visible, setVisible] = useState(false);

  return (
    <div
      className={cn(
        'foreground-card transition-colors duration-300',
        visible && 'border border-primary'
      )}
    >
      <div className='bg-muted flex items-center gap-3 py-2.5 px-4 rounded-lg'>
        <GripVertical
          onClick={() => setVisible((v) => !v)}
          className='shrink-0 text-primary cursor-pointer'
          size={20}
        />
        <p className={cn('flex-1 min-w-0 text-sm', !visible && 'line-clamp-2')}>
          "Beribadahlah pada Allah SWT dengan sempurna jangan syirik, dirikanlah
          sholat, tunaikan zakat, dan jalinlah silaturahmi dengan orangtua dan
          saudara." (HR Bukhari)
        </p>
        <Badge className='shrink-0'>Aktif</Badge>
      </div>

      <div
        className={cn(
          'grid transition-[grid-template-rows,opacity,margin] duration-300 ease-in-out',
          visible
            ? 'grid-rows-[1fr] opacity-100 mt-2'
            : 'grid-rows-[0fr] opacity-0 mt-0 pointer-events-none'
        )}
      >
        <div className='overflow-hidden space-y-2'>
          <div className='py-2.5 px-4 bg-muted rounded-lg flex items-center justify-between'>
            <p className='text-lg'>Status</p>
            <div className='flex items-center gap-2'>
              <Button>Aktif</Button>
              <Button className='bg-primary/40 text-primary'>Terjadwal</Button>
            </div>
          </div>
          <div className='grid grid-cols-2 gap-2'>
            <Button>Selalu</Button>
            <Button variant='secondary'>Terjadwal</Button>
            <Input className='h-auto p-2.5 bg-muted' type='date' />
            <Input className='h-auto p-2.5 bg-muted' type='date' />
            <Input className='h-auto p-2.5 bg-muted' type='time' />
            <Input className='h-auto p-2.5 bg-muted' type='time' />
            <Button className='h-auto p-2.5 col-span-2'>Simpan</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
