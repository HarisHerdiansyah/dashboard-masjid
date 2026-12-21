import TopNav from '@/components/TopNav';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { UserRound } from 'lucide-react';
import { useState } from 'react';
import FrequencyDropdown from './FrequencyDropdown';
import type { FrequencyOption } from './FrequencyDropdown';

export default function AddStudiesView() {
  const [title, setTitle] = useState('');
  const [showInRunningText, setShowInRunningText] = useState(true);
  const [studyType, setStudyType] = useState<'once' | 'routine'>('routine');
  const [frequency, setFrequency] = useState<FrequencyOption>('Bulanan');
  const [startDate, setStartDate] = useState('2026-01-09');
  const [endDate, setEndDate] = useState('2026-01-09');
  const [startTime, setStartTime] = useState('00:00');
  const [endTime, setEndTime] = useState('00:00');
  const [speakers, setSpeakers] = useState(['Ustadz Abdul Somad', '', '']);

  const handleSpeakerChange = (index: number, name: string) => {
    setSpeakers((prev) =>
      prev.map((speaker, i) => (i === index ? name : speaker))
    );
  };

  return (
    <>
      <TopNav wording='Buat Kajian Baru' />

      <div className='foreground-card space-y-2.5'>
        <h2 className='text-lg font-semibold'>Nama Kajian</h2>
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className='h-auto py-3 px-4 bg-muted border-0 rounded-lg placeholder:text-gray-400 text-sm'
          placeholder='Tulis judul atau tema kajian'
        />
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

      <div className='foreground-card space-y-2.5'>
        <h2 className='text-lg font-semibold'>Jenis Kajian</h2>
        <div className='grid grid-cols-2 gap-2'>
          <Button
            type='button'
            onClick={() => setStudyType('once')}
            className={cn(
              'h-auto py-3 px-4 rounded-lg bg-muted text-foreground hover:bg-muted/80 border text-sm font-medium',
              studyType === 'once' ? 'border-primary' : 'border-transparent'
            )}
          >
            Agenda Sekali
          </Button>
          <Button
            type='button'
            onClick={() => setStudyType('routine')}
            className={cn(
              'h-auto py-3 px-4 rounded-lg bg-muted text-foreground hover:bg-muted/80 border text-sm font-medium',
              studyType === 'routine' ? 'border-primary' : 'border-transparent'
            )}
          >
            Agenda Rutin
          </Button>
        </div>
      </div>

      <div className='foreground-card space-y-2.5'>
        <h2 className='text-lg font-semibold'>Rentang Waktu</h2>
        {studyType === 'routine' && (
          <FrequencyDropdown value={frequency} onChange={setFrequency} />
        )}
        <div className='flex items-center gap-2'>
          <Input
            type='date'
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className='flex-1 h-auto py-2.5 px-3 bg-muted border-0 rounded-full text-center text-sm'
          />
          <span className='text-muted-foreground'>-</span>
          <Input
            type='date'
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className='flex-1 h-auto py-2.5 px-3 bg-muted border-0 rounded-full text-center text-sm'
          />
        </div>
        <div className='flex items-center gap-2'>
          <Input
            type='time'
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            className='flex-1 h-auto py-2.5 px-3 bg-muted border-0 rounded-full text-center text-sm'
          />
          <span className='text-muted-foreground'>-</span>
          <Input
            type='time'
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            className='flex-1 h-auto py-2.5 px-3 bg-muted border-0 rounded-full text-center text-sm'
          />
        </div>
      </div>

      <div className='foreground-card space-y-2.5'>
        <h2 className='text-lg font-semibold text-center'>Pembicara</h2>
        {speakers.map((speaker, index) => (
          <div
            key={index}
            className='bg-muted rounded-lg px-4 py-2 flex items-center gap-3'
          >
            <Input
              value={speaker}
              onChange={(e) => handleSpeakerChange(index, e.target.value)}
              className='h-auto flex-1 border-0 bg-transparent p-0 py-1.5 text-sm placeholder:text-gray-400 focus-visible:ring-0'
              placeholder='Ketik nama pembicara'
            />
            <Badge className='bg-white text-primary-foreground px-2.5 py-1 h-auto shrink-0'>
              <UserRound className='fill-current' />
              <span>{index + 1}</span>
            </Badge>
          </div>
        ))}
      </div>

      <Button
        type='button'
        className='w-full h-auto py-3.5 rounded-full text-sm font-semibold'
      >
        Simpan
      </Button>
    </>
  );
}
