import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface VideoPlayerProps {
  url: string;
  title?: string;
  isDisplayed?: boolean;
  className?: string;
}

const getYouTubeId = (url: string): string | null => {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
};

export default function VideoPlayer({
  url,
  title = 'Video player',
  isDisplayed = false,
  className = '',
}: VideoPlayerProps) {
  const youtubeId = getYouTubeId(url);

  return (
    <div
      className={cn(
        'relative w-full aspect-video rounded-lg overflow-hidden bg-black',
        className
      )}
    >
      <Badge
        variant={isDisplayed ? 'alert' : 'alertinvert'}
        className='absolute top-3 left-3 z-10 pointer-events-none'
      >
        {isDisplayed ? 'Ditayangkan' : 'Tidak Ditayangkan'}
      </Badge>

      {youtubeId ? (
        <iframe
          className='w-full h-full'
          src={`https://www.youtube.com/embed/${youtubeId}`}
          title={title}
          allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
          allowFullScreen
        />
      ) : (
        <video
          className='w-full h-full object-cover'
          src={url}
          controls
          playsInline
        >
          Browser kamu tidak mendukung tag video.
        </video>
      )}
    </div>
  );
}
