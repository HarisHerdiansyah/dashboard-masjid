import TopNav from '@/components/TopNav';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight, CirclePlus, UserRound } from 'lucide-react';

export default function StudiesView() {
  return (
    <>
      <TopNav wording='Jadwal Kajian' />
      <div className='foreground-card flex flex-col items-center justify-center gap-2'>
        <CirclePlus
          className='fill-primary text-primary-foreground'
          size={42}
        />
        <p className='text-lg'>Buat Kajian Baru</p>
      </div>
      <div className='foreground-card space-y-2'>
        <h2 className='text-lg'>Agenda Sekali</h2>
        <div className='bg-muted p-3.5 rounded-lg flex items-center justify-between'>
          <aside>
            <p className='mb-1'>Pengajian Rutin Bulanan</p>
            <div className='flex items-center text-sm gap-1'>
              <Badge className='bg-white'>
                <UserRound />
              </Badge>
              <p>Ustadz Adi Hidayat</p>
            </div>
          </aside>
          <div className='w-9 h-9 rounded-full bg-primary/40 flex items-center justify-center'>
            <ArrowUpRight className='text-primary' size={26} />
          </div>
        </div>
      </div>
      {/**/}
      <div className='foreground-card space-y-2'>
        <h2 className='text-lg'>Agenda Rutin</h2>
        <div className='bg-muted p-3.5 rounded-lg flex items-center justify-between'>
          <aside>
            <p className='mb-1'>Pengajian Rutin Bulanan</p>
            <div className='flex items-center text-sm gap-1'>
              <Badge className='bg-white'>
                <UserRound />
                <span>12</span>
              </Badge>
              <p>Ustadz Adi Hidayat</p>
            </div>
          </aside>
          <div className='w-9 h-9 rounded-full bg-primary/40 flex items-center justify-center'>
            <ArrowUpRight className='text-primary' size={26} />
          </div>
        </div>
      </div>
    </>
  );
}
