import TopNav from '@/components/TopNav';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ChevronLeftCircle, Pencil, UserRound } from 'lucide-react';
import { useState } from 'react';

const STUDY_DETAIL = {
  type: 'Agenda Rutin',
  title: 'Kekuatan doa dan dzikir malam hari',
  frequency: 'Bulanan',
  totalAgenda: '30 agenda',
  currentSpeaker: {
    order: 16,
    name: 'Ustadz Abdul Somad',
  },
  startDate: '07/08/2026',
  endDate: '06/09/2026',
  startTime: '19 : 15',
  endTime: '19 : 45',
  speakers: [
    { order: 16, name: 'Ustadz Abdul Somad' },
    { order: 17, name: 'Ustadz Agung Kurnia' },
    { order: 18, name: 'Ustadz Hasan Abdullah Sahal' },
  ],
};

export default function DetailStudiesView() {
  const [showInRunningText, setShowInRunningText] = useState(true);

  return (
    <>
      <TopNav>
        <div className='flex items-center justify-between w-full pr-1'>
          <div className='flex items-center gap-4'>
            <ChevronLeftCircle fill='#000' className='text-primary' size={42} />
            <p className='text-xl text-black font-semibold'>Detail Kajian</p>
          </div>
          <Button
            type='button'
            className='bg-primary-foreground text-foreground hover:bg-primary-foreground/90 rounded-full h-9 px-4 gap-1.5 text-sm font-medium'
          >
            <span>Edit</span>
            <Pencil size={14} />
          </Button>
        </div>
      </TopNav>

      <div className='foreground-card'>
        <div className='bg-muted py-2.5 px-4 rounded-lg flex items-center justify-between gap-2'>
          <p className='text-xs'>Tampilkan di teks berjalan</p>
          <aside className='flex items-center gap-2 shrink-0'>
            <Button
              type='button'
              onClick={() => setShowInRunningText(true)}
              className={cn(
                'h-7 px-6 text-xs',
                !showInRunningText &&
                  'bg-primary/40 text-primary hover:bg-primary/50'
              )}
            >
              Ya
            </Button>
            <Button
              type='button'
              onClick={() => setShowInRunningText(false)}
              className={cn(
                'h-7 px-6 text-xs',
                showInRunningText &&
                  'bg-primary/40 text-primary hover:bg-primary/50'
              )}
            >
              Tidak
            </Button>
          </aside>
        </div>
      </div>

      <div className='foreground-card space-y-3'>
        <div className='space-y-1'>
          <p className='text-xs text-foreground/80'>{STUDY_DETAIL.type}</p>
          <h1 className='text-xl font-bold leading-snug'>
            {STUDY_DETAIL.title}
          </h1>
        </div>
        <div className='flex items-center gap-2'>
          <Badge className='bg-muted text-foreground/90 font-normal px-3 py-1 h-auto'>
            {STUDY_DETAIL.frequency}
          </Badge>
          <Badge className='bg-muted text-foreground/90 font-normal px-3 py-1 h-auto'>
            {STUDY_DETAIL.totalAgenda}
          </Badge>
        </div>
        <div className='bg-muted py-2.5 px-3.5 rounded-lg flex items-center justify-between gap-2'>
          <div className='flex items-center gap-2.5 min-w-0'>
            <Badge className='bg-white text-primary-foreground px-2.5 py-0.5 h-auto shrink-0'>
              <UserRound className='fill-current' />
              <span>{STUDY_DETAIL.currentSpeaker.order}</span>
            </Badge>
            <p className='text-sm truncate'>
              {STUDY_DETAIL.currentSpeaker.name}
            </p>
          </div>
          <Badge className='bg-primary/40 text-primary px-3 py-0.5 h-auto shrink-0'>
            Saat ini
          </Badge>
        </div>
      </div>

      <div className='foreground-card space-y-2.5'>
        <h2 className='text-lg font-semibold text-center'>Rentang Waktu</h2>
        <div className='flex items-center gap-2'>
          <div className='flex-1 bg-muted rounded-full py-2 px-3 text-center text-sm'>
            {STUDY_DETAIL.startDate}
          </div>
          <span className='text-muted-foreground'>-</span>
          <div className='flex-1 bg-muted rounded-full py-2 px-3 text-center text-sm'>
            {STUDY_DETAIL.endDate}
          </div>
        </div>
        <div className='flex items-center gap-2'>
          <div className='flex-1 bg-muted rounded-full py-2 px-3 text-center text-sm'>
            {STUDY_DETAIL.startTime}
          </div>
          <span className='text-muted-foreground'>-</span>
          <div className='flex-1 bg-muted rounded-full py-2 px-3 text-center text-sm'>
            {STUDY_DETAIL.endTime}
          </div>
        </div>
      </div>

      <div className='foreground-card space-y-2.5'>
        <h2 className='text-lg font-semibold text-center'>Pembicara</h2>
        {STUDY_DETAIL.speakers.map((speaker) => (
          <div
            key={speaker.order}
            className='bg-muted rounded-lg px-4 py-3.5 flex items-center justify-between gap-3'
          >
            <p className='text-sm'>{speaker.name}</p>
            <Badge className='bg-white text-primary-foreground px-3 py-1 h-auto shrink-0'>
              <UserRound className='fill-current' />
              <span>{speaker.order}</span>
            </Badge>
          </div>
        ))}
      </div>
    </>
  );
}
