import TopNav from '@/components/TopNav';
import VideoPlayer from '@/components/VideoPlayer';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Link } from '@tanstack/react-router';
import {
  ArrowUpRight,
  ChevronRight,
  GripVertical,
  MoreVertical,
  Play,
  UserRound,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

type RunningTextStatus = 'aktif' | 'nonaktif' | 'integrasi';

interface RunningTextItem {
  id: string;
  text: string;
  status: RunningTextStatus;
}

interface StudyItem {
  id: string;
  title: string;
  speaker: string;
  speakerOrder?: number;
}

const MOSQUE_INFO = {
  location: 'Ujungberung, Bandung',
  name: 'Masjid Al-Falah',
};

const RUNNING_TEXT_ITEMS: RunningTextItem[] = [
  {
    id: '1',
    text: '"Beribadahlah pada Allah SWT dengan sempurna jangan syirik, dirikanlah....',
    status: 'aktif',
  },
  {
    id: '2',
    text: 'Sampaikanlah dariku walau hanya satu ayat." (HR. Bukhari)',
    status: 'nonaktif',
  },
  {
    id: '3',
    text: 'Kultum Tarawih - Ustadz Abdul Somad',
    status: 'integrasi',
  },
];

const STUDY_ITEMS: StudyItem[] = [
  {
    id: '1',
    title: 'Pengajian Rutin Bulanan',
    speaker: 'Ustadz Sulthon Hizbullah',
  },
  {
    id: '2',
    title: 'Kultum Tarawih',
    speaker: 'Ustadz Abdul Somad',
    speakerOrder: 16,
  },
];

const STATUS_BADGE_CONFIG: Record<
  RunningTextStatus,
  { label: string; className: string }
> = {
  aktif: {
    label: 'aktif',
    className: 'bg-primary text-primary-foreground',
  },
  nonaktif: {
    label: 'nonaktif',
    className: 'bg-primary-foreground text-primary',
  },
  integrasi: {
    label: 'Terintegrasi',
    className: 'bg-accent text-accent-foreground',
  },
};

export default function DashboardView() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hasMedia, setHasMedia] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleMouseDown = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <div className='flex-1 flex flex-col gap-2'>
      <TopNav className='px-4 py-2.5 gap-4'>
        <div className='size-[37px] rounded-full bg-primary-foreground flex items-center justify-center shrink-0'>
          <img
            src='/img/logo-masjid.svg'
            alt='Logo Jam Masjid'
            className='shrink-0'
          />
        </div>

        <div className='flex-1 min-w-0 flex flex-col gap-0.5'>
          <div className='flex items-center gap-1.5'>
            <img
              src='/img/icon-location-dark.svg'
              alt=''
              className='shrink-0'
            />
            <p className='text-[11px] leading-none text-primary-foreground truncate'>
              {MOSQUE_INFO.location}
            </p>
          </div>
          <h1 className='text-xl font-semibold leading-none text-primary-foreground truncate'>
            {MOSQUE_INFO.name}
          </h1>
        </div>

        <Link
          to='/settings'
          aria-label='Pengaturan'
          className='shrink-0 rounded-full p-1 transition-opacity hover:opacity-80'
        >
          <img src='/img/icon-settings.svg' alt='' className='shrink-0' />
        </Link>
      </TopNav>

      <section className='foreground-card p-4 space-y-2.5'>
        <div className='flex items-center justify-between gap-2'>
          <h2 className='text-lg font-semibold leading-none text-foreground'>
            Media Display
          </h2>
          <Link
            to='/media'
            className={cn(
              buttonVariants({ size: 'xs' }),
              'h-7.5 px-3 gap-2 text-[10px] font-medium'
            )}
          >
            <span>Tampilkan Semua</span>
            <ChevronRight className='size-3' />
          </Link>
        </div>

        {!hasMedia ? (
          <div className='h-40 rounded-lg bg-muted flex flex-col items-center justify-center gap-2 p-4 text-center'>
            <p className='text-xs text-foreground/80'>
              Belum ada media yang sedang ditayangkan.
            </p>
            <div className='flex items-center gap-2'>
              <Link
                to='/media'
                className={cn(
                  buttonVariants({ size: 'xs' }),
                  'px-3 text-[10px]'
                )}
              >
                Pilih Media
              </Link>
              <button
                type='button'
                onClick={() => setHasMedia(true)}
                className={cn(
                  buttonVariants({ variant: 'secondary', size: 'xs' }),
                  'px-3 text-[10px] bg-primary-foreground text-primary'
                )}
              >
                Pulihkan
              </button>
            </div>
          </div>
        ) : isPlaying ? (
          <div className='space-y-2'>
            <VideoPlayer
              url='https://youtu.be/CU5bdmRgp0o'
              isDisplayed
            />
            <button
              type='button'
              onClick={() => setIsPlaying(false)}
              className='w-full text-center text-[11px] text-foreground/70 hover:text-foreground transition-colors cursor-pointer'
            >
              Tutup pemutar
            </button>
          </div>
        ) : (
          <div className='relative h-40 w-full rounded-lg overflow-hidden bg-black'>
            <img
              src='/img/media-preview.png'
              alt='Pratinjau media yang sedang ditayangkan'
              className='absolute inset-0 size-full object-cover'
            />
            <div
              aria-hidden='true'
              className='absolute inset-0 bg-gradient-to-b from-black/50 to-transparent pointer-events-none'
            />

            <div className='relative z-10 flex h-full flex-col justify-between px-3.5 py-2.5'>
              <div className='flex items-center justify-between'>
                <Badge
                  variant='alert'
                  className='gap-1.5 px-2.5 py-1 h-auto text-[10px] font-medium'
                >
                  <span className='size-1.5 rounded-full bg-foreground shrink-0' />
                  <span>Sedang Ditayangkan</span>
                </Badge>

                <div ref={menuRef} className='relative'>
                  <button
                    type='button'
                    aria-label='Opsi media'
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen((prev) => !prev)}
                    className='rounded-full p-1 -mr-1 text-foreground transition-colors hover:bg-black/30 cursor-pointer'
                  >
                    <MoreVertical className='size-4' />
                  </button>

                  {menuOpen && (
                    <div
                      role='menu'
                      className='absolute right-0 top-7 z-20 w-24 rounded-md bg-muted p-1 shadow-lg flex flex-col gap-1'
                    >
                      <Link
                        to='/media'
                        role='menuitem'
                        onClick={() => setMenuOpen(false)}
                        className='w-full rounded px-2 py-1.5 text-center text-[10px] font-medium text-foreground transition-colors hover:bg-accent'
                      >
                        Ganti Media
                      </Link>
                      <button
                        type='button'
                        role='menuitem'
                        onClick={() => {
                          setHasMedia(false);
                          setMenuOpen(false);
                        }}
                        className='w-full rounded px-2 py-1.5 text-center text-[10px] font-medium text-foreground transition-colors hover:bg-accent cursor-pointer'
                      >
                        Hapus
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <button
                type='button'
                aria-label='Putar media'
                onClick={() => setIsPlaying(true)}
                className='mx-auto flex items-center justify-center rounded-full p-2 text-foreground transition-transform hover:scale-110 cursor-pointer'
              >
                <Play className='size-6 fill-current' />
              </button>

              <div className='h-4' aria-hidden='true' />
            </div>
          </div>
        )}
      </section>

      <section className='foreground-card p-4 space-y-2.5'>
        <div className='flex items-center justify-between gap-2'>
          <h2 className='text-lg font-semibold leading-none text-foreground'>
            Teks Berjalan
          </h2>
          <Link
            to='/running-text'
            className={cn(
              buttonVariants({ size: 'xs' }),
              'h-7.5 px-3 gap-2 text-[10px] font-medium'
            )}
          >
            <span>Tampilkan Semua</span>
            <ChevronRight className='size-3' />
          </Link>
        </div>

        <div className='space-y-2.5'>
          {RUNNING_TEXT_ITEMS.map((item) => {
            const badge = STATUS_BADGE_CONFIG[item.status];
            return (
              <div
                key={item.id}
                className='bg-muted rounded-[20px] px-3.5 py-2.5 flex items-center gap-3'
              >
                <GripVertical
                  className='shrink-0 text-primary'
                  size={18}
                  aria-hidden='true'
                />
                <p className='flex-1 min-w-0 text-[11px] leading-snug text-foreground line-clamp-2'>
                  {item.text}
                </p>
                <Badge
                  className={cn(
                    'shrink-0 px-2.5 py-0.5 h-auto text-[10px] font-medium',
                    badge.className
                  )}
                >
                  {badge.label}
                </Badge>
              </div>
            );
          })}
        </div>
      </section>

      <section className='foreground-card p-4 space-y-2.5'>
        <div className='flex items-center justify-between gap-2'>
          <h2 className='text-lg font-semibold leading-none text-foreground'>
            Jadwal Kajian
          </h2>
          <Link
            to='/studies'
            className={cn(
              buttonVariants({ size: 'xs' }),
              'h-7.5 px-3 gap-2 text-[10px] font-medium'
            )}
          >
            <span>Tampilkan Semua</span>
            <ChevronRight className='size-3' />
          </Link>
        </div>

        <div className='space-y-2.5'>
          {STUDY_ITEMS.map((study) => (
            <div
              key={study.id}
              className='bg-muted rounded-[20px] p-3.5 flex items-center justify-between gap-3'
            >
              <div className='min-w-0 space-y-1'>
                <p className='text-sm font-medium leading-tight text-foreground truncate'>
                  {study.title}
                </p>
                <div className='flex items-center gap-1.5 text-[11px] text-foreground'>
                  <Badge className='bg-foreground text-primary-foreground px-1.5 py-0.5 h-auto text-[9px] gap-1 shrink-0'>
                    <UserRound className='size-2.5 fill-current' />
                    {study.speakerOrder !== undefined && (
                      <span>{study.speakerOrder}</span>
                    )}
                  </Badge>
                  <span className='truncate'>{study.speaker}</span>
                </div>
              </div>

              <Link
                to='/studies/$id'
                params={{ id: study.id }}
                aria-label={`Lihat detail ${study.title}`}
                className='size-8 rounded-full bg-accent flex items-center justify-center shrink-0 transition-opacity hover:opacity-80'
              >
                <ArrowUpRight className='size-4 text-primary' />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
