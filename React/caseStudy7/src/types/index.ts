// User session
export interface SessionState {
  userId: string;
  token: string;
  expiresAt: number;
  role?: 'admin' | 'user';
  setSession: (userId: string, token: string, expiresAt: number) => void;
  clearSession: () => void;
}

// Note history
export interface HistoryEntry {
  noteId: string;
  action: string;
  timestamp: number;
}

export interface HistoryState {
  history: HistoryEntry[];
  addHistoryEntry: (entry: Omit<HistoryEntry, 'timestamp'>) => void;
  clearHistory: () => void;
}

// Collaborators
export interface Collaborator {
  id: string;
  name: string;
}

export interface CollaboratorsState {
  collaborators: Collaborator[];
  setCollaborators: (data: Collaborator[]) => void;
}
