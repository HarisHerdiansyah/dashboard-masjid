import TopNav from '@/components/TopNav';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import VideoPlayer from '@/components/VideoPlayer';
import { CirclePlus } from 'lucide-react';

export default function MediaView() {
  return (
    <>
      <TopNav wording='Media Display' />
      <div className='foreground-card flex flex-col items-center justify-center gap-2'>
        <CirclePlus
          className='fill-primary text-primary-foreground'
          size={42}
        />
        <p className='text-lg'>Tambahkan ke Display</p>
        <div className='flex items-center gap-2'>
          <Badge className='text-white bg-primary/40'>Masukkan Link URL</Badge>
          <p>atau</p>
          <Badge className='text-white bg-primary/40'>Unggah Media</Badge>
        </div>
      </div>
      <div className='foreground-card space-y-3'>
        <VideoPlayer url='https://youtu.be/CU5bdmRgp0o' isDisplayed />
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
      {/**/}
      <div className='foreground-card space-y-3'>
        <VideoPlayer url='https://youtu.be/G5PTiZBcQEs' isDisplayed={false} />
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
    </>
  );
}
