import { create } from 'zustand';

export interface ProjectState {
	currentProjectId?: string;
	setProjectId: (id?: string) => void;
}

export const useProjectState = create<ProjectState>((set) => ({
	currentProjectId: undefined,
	setProjectId: (id) => set({ currentProjectId: id }),
}));
