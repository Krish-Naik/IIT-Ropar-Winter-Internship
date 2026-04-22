import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchCollaborators } from '../api/collaboratorsAPI';
import { useCollaboratorsStore } from '../stores/collaboratorsStore';

export default function CollaboratorsList() {
  const collaborators = useCollaboratorsStore(
    (state) => state.collaborators
  );
  const setCollaborators = useCollaboratorsStore(
    (state) => state.setCollaborators
  );

  const { data, isLoading } = useQuery({
    queryKey: ['collaborators'],
    queryFn: fetchCollaborators,
  });

  useEffect(() => {
    if (data) {
      setCollaborators(data);
    }
  }, [data, setCollaborators]);

  if (isLoading) return <p>Loading collaborators...</p>;

  return (
    <ul>
      {collaborators.map((c) => (
        <li key={c.id}>{c.name}</li>
      ))}
    </ul>
  );
}
