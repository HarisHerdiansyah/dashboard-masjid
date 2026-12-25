import { createRootRoute } from '@tanstack/react-router';
import { Outlet } from '@tanstack/react-router';

export const Route = createRootRoute({
  component: () => (
    <main className='min-h-screen max-w-md mx-auto p-4 border border-mist-700 bg-[#101016] space-y-2 flex flex-col gap-4 overflow-hidden'>
      <Outlet />
    </main>
  ),
});
