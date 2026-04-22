export type Collaborator = {
  id: number;
  name: string;
};

export async function fetchCollaborators(): Promise<Collaborator[]> {
  const response = await fetch(
    'https://jsonplaceholder.typicode.com/users'
  );
  return response.json();
}
