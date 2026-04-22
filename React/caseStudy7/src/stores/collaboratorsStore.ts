import { create } from 'zustand';
import type { Collaborator } from '../api/collaboratorsAPI';

type CollaboratorsState = {
  collaborators: Collaborator[];
  setCollaborators: (data: Collaborator[]) => void;
};

export const useCollaboratorsStore = create<CollaboratorsState>((set) => ({
  collaborators: [],
  setCollaborators: (data) => set({ collaborators: data }),
}));
