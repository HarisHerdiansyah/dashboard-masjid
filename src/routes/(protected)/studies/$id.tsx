import { createFileRoute } from '@tanstack/react-router';
import DetailStudiesView from './-components/DetailStudiesView';

export const Route = createFileRoute('/(protected)/studies/$id')({
  component: () => <DetailStudiesView />,
});
