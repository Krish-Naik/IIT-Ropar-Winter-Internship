import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import CollaboratorsList from './components/CollaboratorsList';

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <h1>Collaborators</h1>
      <CollaboratorsList />
    </QueryClientProvider>
  );
}
