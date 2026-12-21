import { createFileRoute } from '@tanstack/react-router';
import AddStudiesView from './-components/AddStudiesView';

export const Route = createFileRoute('/(protected)/studies/add')({
  component: () => <AddStudiesView />,
});
