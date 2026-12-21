import { ChevronLeftCircle } from 'lucide-react';

interface TopNavProps {
  children?: React.ReactNode;
  wording?: string;
}

export default function TopNav({ children, wording }: TopNavProps) {
  return (
    <nav className='bg-primary p-2 rounded-full flex items-center gap-4'>
      {children ?? (
        <>
          <ChevronLeftCircle fill='#000' className='text-primary' size={42} />
          <p className='text-xl text-black font-semibold'>{wording}</p>
        </>
      )}
    </nav>
  );
}
