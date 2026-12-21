import { createFileRoute } from '@tanstack/react-router';
import StudiesView from './-components/StudiesView';

export const Route = createFileRoute('/(protected)/studies/')({
  component: () => <StudiesView />,
});
