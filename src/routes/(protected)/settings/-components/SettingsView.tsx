import TopNav from '@/components/TopNav';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { useNavigate, useRouter } from '@tanstack/react-router';
import { useState, type FormEvent } from 'react';
import { CALCULATION_METHODS } from './calculationMethods';
import NumberStepper from './NumberStepper';
import SolarAngleModal from './SolarAngleModal';

type PrayerKey = 'subuh' | 'zuhur' | 'ashar' | 'maghrib' | 'isya' | 'syuruq';

interface PrayerSchedule {
  key: PrayerKey;
  label: string;
  baseMinutes: number;
}

const PRAYER_SCHEDULES: PrayerSchedule[] = [
  { key: 'subuh', label: 'Subuh', baseMinutes: 4 * 60 + 19 },
  { key: 'zuhur', label: 'Zuhur', baseMinutes: 11 * 60 + 37 },
  { key: 'ashar', label: 'Ashar', baseMinutes: 14 * 60 + 54 },
  { key: 'maghrib', label: 'Maghrib', baseMinutes: 17 * 60 + 37 },
  { key: 'isya', label: 'Isya', baseMinutes: 18 * 60 + 46 },
  { key: 'syuruq', label: 'Syuruq', baseMinutes: 5 * 60 + 37 },
];

const INITIAL_OFFSETS: Record<PrayerKey, number> = {
  subuh: 0,
  zuhur: 0,
  ashar: 0,
  maghrib: 0,
  isya: 0,
  syuruq: 0,
};

const formatAdjustedTime = (baseMinutes: number, offsetMinutes: number) => {
  const total = (((baseMinutes + offsetMinutes) % 1440) + 1440) % 1440;
  const hours = String(Math.floor(total / 60)).padStart(2, '0');
  const minutes = String(total % 60).padStart(2, '0');
  return `${hours} : ${minutes}`;
};

export default function SettingsView() {
  const router = useRouter();
  const navigate = useNavigate();

  const [mosqueName, setMosqueName] = useState('Masjid Al-Falah');
  const [locationLabel, setLocationLabel] = useState('');
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState('');

  const [selectedMethod, setSelectedMethod] = useState<string>('kemenag');
  const [customSubuh, setCustomSubuh] = useState(-20.0);
  const [customIsya, setCustomIsya] = useState(-18.0);
  const [isInfoOpen, setIsInfoOpen] = useState(false);

  const [ihtiyathOffsets, setIhtiyathOffsets] =
    useState<Record<PrayerKey, number>>(INITIAL_OFFSETS);
  const [saved, setSaved] = useState(false);

  const handleBack = () => {
    if (window.history.length > 1) {
      router.history.back();
    } else {
      void navigate({ to: '/dashboard' });
    }
  };

  const handleDetectLocation = () => {
    if (!('geolocation' in navigator)) {
      setLocationError('Perangkat tidak mendukung deteksi lokasi.');
      return;
    }

    setLocating(true);
    setLocationError('');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocationLabel(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
        setLocating(false);
        setSaved(false);
      },
      () => {
        setLocationError('Izin lokasi ditolak atau tidak tersedia.');
        setLocating(false);
      },
      { timeout: 10000 }
    );
  };

  const handleOffsetChange = (key: PrayerKey, nextValue: number) => {
    setIhtiyathOffsets((prev) => ({
      ...prev,
      [key]: nextValue,
    }));
    setSaved(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaved(true);
  };

  return (
    <>
      <form onSubmit={handleSubmit} className='flex-1 flex flex-col gap-2'>
        <TopNav wording='Pengaturan' onBack={handleBack} />

        <section
          aria-label='Pratinjau informasi masjid'
          className='foreground-card px-4 py-5 flex items-center justify-center gap-5'
        >
          <Badge className='bg-accent text-accent-foreground px-2.5 py-1 h-auto text-[11px] font-normal shrink-0'>
            Pratinjau
          </Badge>

          <div className='min-w-0 flex flex-col gap-0.5'>
            <div className='flex items-center gap-1.5'>
              <img
                src='/img/icon-location-light.svg'
                alt=''
                className='shrink-0'
              />
              <p className='text-[11px] leading-none text-foreground truncate'>
                {locationLabel || 'Kecamatan, Kota'}
              </p>
            </div>
            <p className='text-xl font-semibold leading-none text-foreground truncate'>
              {mosqueName.trim() || 'Nama Masjid'}
            </p>
          </div>
        </section>

        <section className='foreground-card p-4 space-y-2.5'>
          <label
            htmlFor='mosque-name-input'
            className='block text-lg font-semibold leading-none text-foreground'
          >
            Nama Masjid
          </label>
          <Input
            id='mosque-name-input'
            value={mosqueName}
            onChange={(e) => {
              setMosqueName(e.target.value);
              setSaved(false);
            }}
            placeholder='Masukkan nama masjid'
            className='h-auto rounded-[20px] border-0 bg-muted px-4 py-3.5 text-sm font-medium text-foreground placeholder:text-foreground/50'
          />
        </section>

        <section className='foreground-card p-4 space-y-2.5'>
          <h2 className='text-lg font-semibold leading-none text-foreground'>
            Gunakan Lokasi Saat Ini
          </h2>
          <button
            type='button'
            onClick={handleDetectLocation}
            disabled={locating}
            className='w-full rounded-[20px] bg-muted px-4 py-3.5 flex items-center justify-between gap-3 text-left transition-colors hover:bg-muted/80 disabled:opacity-70 cursor-pointer'
          >
            <span
              className={cn(
                'flex-1 min-w-0 truncate text-sm font-medium text-foreground',
                !locationLabel && !locating && 'opacity-50'
              )}
            >
              {locating
                ? 'Menentukan lokasi...'
                : locationLabel || 'Klik untuk menentukan lokasi'}
            </span>
            <img src='/img/icon-map-pin.svg' alt='' className='shrink-0' />
          </button>
          {locationError && (
            <p className='text-[11px] text-destructive px-1'>{locationError}</p>
          )}
        </section>

        <section className='foreground-card p-4 space-y-3.5'>
          <div className='flex items-center justify-between gap-3'>
            <div className='space-y-1 min-w-0'>
              <h2 className='text-lg font-semibold leading-none text-foreground'>
                Perhitungan Subuh &amp; Isya
              </h2>
              <p className='text-[11px] leading-snug text-foreground/90'>
                Waktu salat berdasarkan sudut derajat matahari
              </p>
            </div>

            <button
              type='button'
              onClick={() => setIsInfoOpen(true)}
              aria-label='Lihat informasi sudut matahari Subuh dan Isya'
              className='shrink-0 rounded-full transition-opacity hover:opacity-80 cursor-pointer'
            >
              <img src='/img/icon-info.svg' alt='' className='shrink-0' />
            </button>
          </div>

          <div className='grid grid-cols-3 gap-2.5'>
            {CALCULATION_METHODS.map((method) => {
              const isSelected = selectedMethod === method.id;
              return (
                <button
                  key={method.id}
                  type='button'
                  aria-pressed={isSelected}
                  onClick={() => {
                    setSelectedMethod(method.id);
                    setSaved(false);
                  }}
                  className={cn(
                    'rounded-[20px] bg-muted px-3 py-3.5 text-left font-medium leading-tight text-foreground border transition-colors flex items-center min-h-14 cursor-pointer',
                    method.compactLabel ? 'text-[9px]' : 'text-[10px]',
                    isSelected
                      ? 'border-primary'
                      : 'border-transparent hover:border-primary/40'
                  )}
                >
                  {method.label}
                </button>
              );
            })}

            <button
              type='button'
              aria-pressed={selectedMethod === 'custom'}
              onClick={() => {
                setSelectedMethod('custom');
                setSaved(false);
              }}
              className={cn(
                'rounded-[20px] bg-muted px-3 py-3.5 text-center text-[10px] font-medium leading-tight text-foreground border transition-colors flex items-center justify-center min-h-14 cursor-pointer',
                selectedMethod === 'custom'
                  ? 'border-primary'
                  : 'border-transparent hover:border-primary/40'
              )}
            >
              Custom
            </button>
          </div>

          {selectedMethod === 'custom' && (
            <div className='space-y-2.5 pt-1'>
              <div className='space-y-1'>
                <h3 className='text-sm font-medium leading-none text-foreground'>
                  Perhitungan Waktu Kustom
                </h3>
                <p className='text-[10px] leading-snug text-foreground/85'>
                  Range: -30.0° sampai 0.0° (negatif = di bawah ufuk)
                </p>
              </div>

              <div className='flex items-stretch gap-2.5'>
                <div className='flex-1 min-w-0 rounded-[20px] bg-muted px-4 py-2.5 flex items-center'>
                  <span className='text-xs font-medium text-foreground'>
                    Subuh
                  </span>
                </div>
                <NumberStepper
                  value={customSubuh}
                  displayValue={customSubuh.toFixed(1)}
                  min={-30}
                  max={0}
                  step={0.5}
                  label='sudut Subuh'
                  onChange={(next) => {
                    setCustomSubuh(next);
                    setSaved(false);
                  }}
                  valueClassName='min-w-16'
                />
              </div>

              <div className='flex items-stretch gap-2.5'>
                <div className='flex-1 min-w-0 rounded-[20px] bg-muted px-4 py-2.5 flex items-center'>
                  <span className='text-xs font-medium text-foreground'>
                    Isya
                  </span>
                </div>
                <NumberStepper
                  value={customIsya}
                  displayValue={customIsya.toFixed(1)}
                  min={-30}
                  max={0}
                  step={0.5}
                  label='sudut Isya'
                  onChange={(next) => {
                    setCustomIsya(next);
                    setSaved(false);
                  }}
                  valueClassName='min-w-16'
                />
              </div>
            </div>
          )}
        </section>

        <section className='foreground-card p-4 space-y-3.5'>
          <div className='space-y-1'>
            <h2 className='text-lg font-semibold leading-none text-foreground'>
              Ihtiyath Waktu Sholat
            </h2>
            <p className='text-[11px] leading-snug text-foreground/90'>
              Penyesuaian waktu untuk menjamin keabsahan awal salat
            </p>
          </div>

          <div className='space-y-2.5'>
            {PRAYER_SCHEDULES.map((prayer) => {
              const offset = ihtiyathOffsets[prayer.key];
              return (
                <div key={prayer.key} className='flex items-stretch gap-2.5'>
                  <div className='flex-1 min-w-0 rounded-[20px] bg-muted px-4 py-2.5 flex items-center'>
                    <span className='text-xs font-medium text-foreground'>
                      {prayer.label}
                    </span>
                  </div>

                  <div className='w-16 min-h-[42px] rounded-[20px] bg-accent flex items-center justify-center shrink-0 px-2'>
                    <span className='text-sm font-medium tabular-nums text-foreground whitespace-nowrap'>
                      {formatAdjustedTime(prayer.baseMinutes, offset)}
                    </span>
                  </div>

                  <NumberStepper
                    value={offset}
                    displayValue={String(offset)}
                    min={-30}
                    max={30}
                    step={1}
                    label={`ihtiyath ${prayer.label}`}
                    onChange={(next) => handleOffsetChange(prayer.key, next)}
                  />
                </div>
              );
            })}
          </div>
        </section>

        <Button
          type='submit'
          className='w-full h-auto py-3.5 rounded-full text-sm font-medium'
        >
          {saved ? 'Pengaturan Tersimpan' : 'Simpan'}
        </Button>
      </form>

      <SolarAngleModal open={isInfoOpen} onClose={() => setIsInfoOpen(false)} />
    </>
  );
}
