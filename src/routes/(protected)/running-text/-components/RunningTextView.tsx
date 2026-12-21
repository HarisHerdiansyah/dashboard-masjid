import TopNav from '@/components/TopNav';
import { Input } from '@/components/ui/input';
import { CirclePlus } from 'lucide-react';
import TextCard from './TextCard';

export default function RunningTextView() {
  return (
    <>
      <TopNav wording='Teks Berjalan' />
      <div className='foreground-card flex flex-col items-center justify-center gap-1.5'>
        <p className='text-lg font-semibold'>Buat Teks Baru</p>
        <div className='relative w-full'>
          <CirclePlus
            className='fill-primary text-primary-foreground absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none'
            size={36}
          />
          <Input
            className='h-auto py-3 pl-13 pr-4 placeholder:text-gray-400'
            placeholder='Tulis hadist, kata mutiara, atau pengumuman.'
          />
        </div>
      </div>
      {/**/}
      <TextCard />
    </>
  );
}
