import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import { Client, Project, Task, Priority, TaskStatus } from '@/types';

const AVATAR_COLORS = [
    '#2563eb', // Blue
    '#16a34a', // Green
    '#db2777', // Pink
    '#9333ea', // Purple
    '#ea580c', // Orange
    '#0891b2', // Cyan
    '#dc2626', // Red
    '#4f46e5', // Indigo
];

interface FocusState {
    clients: Client[];
    projects: Project[];
    tasks: Task[];

    // Actions
    addClient: (client: Omit<Client, 'id' | 'createdAt' | 'avatarColor'>) => void;
    updateClient: (id: string, updates: Partial<Client>) => void;
    deleteClient: (id: string) => void;

    addProject: (project: Omit<Project, 'id' | 'createdAt'>) => void;
    updateProject: (id: string, updates: Partial<Project>) => void;
    deleteProject: (id: string) => void;

    addTask: (task: Omit<Task, 'id' | 'createdAt'>, projectId: string) => void;
    updateTask: (id: string, updates: Partial<Task>) => void;
    deleteTask: (id: string) => void;
    moveTask: (taskId: string, newStatus: TaskStatus) => void;
}

export const useStore = create<FocusState>()(
    persist(
        (set) => ({
            clients: [],
            projects: [],
            tasks: [],

            addClient: (client) => set((state) => ({
                clients: [...state.clients, {
                    ...client,
                    id: uuidv4(),
                    createdAt: new Date().toISOString(),
                    avatarColor: AVATAR_COLORS[state.clients.length % AVATAR_COLORS.length]
                }]
            })),
            updateClient: (id, updates) => set((state) => ({
                clients: state.clients.map((c) => (c.id === id ? { ...c, ...updates } : c))
            })),
            deleteClient: (id) => set((state) => {
                const clientProjectIds = state.projects
                    .filter(p => p.clientId === id)
                    .map(p => p.id);

                return {
                    clients: state.clients.filter((c) => c.id !== id),
                    projects: state.projects.filter(p => p.clientId !== id),
                    tasks: state.tasks.filter(t => !clientProjectIds.includes(t.projectId))
                };
            }),

            addProject: (project) => set((state) => ({
                projects: [...state.projects, { ...project, id: uuidv4(), createdAt: new Date().toISOString() }]
            })),
            updateProject: (id, updates) => set((state) => ({
                projects: state.projects.map((p) => (p.id === id ? { ...p, ...updates } : p))
            })),
            deleteProject: (id) => set((state) => ({
                projects: state.projects.filter((p) => p.id !== id),
                tasks: state.tasks.filter(t => t.projectId !== id)
            })),

            addTask: (task, projectId) => set((state) => ({
                tasks: [...state.tasks, { ...task, projectId, id: uuidv4(), createdAt: new Date().toISOString() }]
            })),
            updateTask: (id, updates) => set((state) => ({
                tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t))
            })),
            deleteTask: (id) => set((state) => ({
                tasks: state.tasks.filter((t) => t.id !== id)
            })),
            moveTask: (taskId, newStatus) => set((state) => ({
                tasks: state.tasks.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
            })),
        }),
        {
            name: 'focus-desk-storage',
            storage: createJSONStorage(() => localStorage),
        }
    )
);
