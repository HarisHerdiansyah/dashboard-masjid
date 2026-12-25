import { createFileRoute, redirect } from '@tanstack/react-router';
import OnboardView from './-components/OnboardView';

export const Route = createFileRoute('/')({
  // beforeLoad: () => {
  //   if (isAuthenticated()) {
  //     throw redirect({ to: '/dashboard', replace: true })
  //   }
  // },
  component: () => <OnboardView />,
});
