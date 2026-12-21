import { createFileRoute } from '@tanstack/react-router';
import RunningTextView from './-components/RunningTextView';

export const Route = createFileRoute('/(protected)/running-text/')({
  component: () => <RunningTextView />,
});
