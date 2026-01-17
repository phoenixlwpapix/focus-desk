'use client';

import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { ProjectCard } from '@/components/project/ProjectCard'; // Corrected Path
import { Plus, X, Pencil, Trash2, Check } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { ConfirmModal } from '@/components/ui/ConfirmModal';
import { Project, Priority } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { useMounted } from '@/hooks/useMounted';

interface ClientViewProps {
    clientId: string;
}

export function ClientView({ clientId }: ClientViewProps) {
    const mounted = useMounted();
    const router = useRouter();
    const { clients, projects, tasks, addProject, updateClient, deleteClient } = useStore();
    const client = clients.find(c => c.id === clientId);
    const clientProjects = projects.filter(p => p.clientId === clientId);

    const [isCreating, setIsCreating] = useState(false);
    const [newProjectTitle, setNewProjectTitle] = useState('');
    const [newProjectPriority, setNewProjectPriority] = useState<Priority>('medium');

    // Client Editing State
    const [isEditingClient, setIsEditingClient] = useState(false);
    const [clientNameInput, setClientNameInput] = useState('');
    const [isDeleteClientModalOpen, setIsDeleteClientModalOpen] = useState(false);

    if (!mounted) return null;
    if (!client) return <div className="p-8">Client not found.</div>;

    const handleCreateProject = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newProjectTitle.trim()) return;

        addProject({
            clientId,
            title: newProjectTitle,
            priority: newProjectPriority,
            // No due date for quick create
        });
        setNewProjectTitle('');
        setIsCreating(false);
    };

    const handleSaveClientName = () => {
        if (clientNameInput.trim() && client) {
            updateClient(client.id, { name: clientNameInput.trim() });
            setIsEditingClient(false);
        }
    };

    const startEditingClient = () => {
        if (client) {
            setClientNameInput(client.name);
            setIsEditingClient(true);
        }
    };

    const handleDeleteClient = () => {
        if (client) {
            deleteClient(client.id);
            router.push('/dashboard');
        }
    };

    return (
        <div className="p-8 h-full overflow-y-auto">
            <header className="mb-8 border-b border-zinc-200 pb-6">
                <div className="flex items-center gap-4 mb-2">
                    <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: client.avatarColor }}
                    />
                    {isEditingClient ? (
                        <div className="flex items-center gap-2">
                            <input
                                autoFocus
                                type="text"
                                value={clientNameInput}
                                onChange={(e) => setClientNameInput(e.target.value)}
                                className="text-3xl font-bold text-zinc-900 border-b-2 border-indigo-500 focus:outline-none px-1 py-0 min-w-[200px]"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') handleSaveClientName();
                                    if (e.key === 'Escape') setIsEditingClient(false);
                                }}
                            />
                            <button
                                onClick={handleSaveClientName}
                                className="p-1.5 text-green-600 hover:bg-green-50 rounded-md transition-colors"
                            >
                                <Check size={20} />
                            </button>
                            <button
                                onClick={() => setIsEditingClient(false)}
                                className="p-1.5 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>
                    ) : (
                        <div className="group flex items-center gap-3">
                            <h1 className="text-3xl font-bold text-zinc-900">{client.name}</h1>
                            <div className="opacity-0 group-hover:opacity-100 flex items-center gap-1 transition-opacity">
                                <button
                                    onClick={startEditingClient}
                                    className="p-1.5 text-zinc-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors"
                                    title="Rename Client"
                                >
                                    <Pencil size={18} />
                                </button>
                                <button
                                    onClick={() => setIsDeleteClientModalOpen(true)}
                                    className="p-1.5 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                                    title="Delete Client"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    )}
                </div>
                <div className="flex items-center gap-3 mt-1">
                    <Badge variant={client.status === 'active' ? 'accent' : 'secondary'}>
                        {client.status}
                    </Badge>
                    <p className="text-zinc-500">{clientProjects.length} Projects</p>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Create New Card */}
                {isCreating ? (
                    <div className="bg-white rounded-xl p-5 border border-indigo-200 shadow-md ring-2 ring-indigo-500/10 h-full flex flex-col">
                        <form onSubmit={handleCreateProject} className="flex flex-col h-full">
                            <input
                                autoFocus
                                type="text"
                                placeholder="Project Title"
                                className="w-full text-lg font-semibold mb-4 focus:outline-none"
                                value={newProjectTitle}
                                onChange={(e) => setNewProjectTitle(e.target.value)}
                            />

                            <div className="flex gap-2 mb-4">
                                {(['low', 'medium', 'high'] as Priority[]).map((p) => (
                                    <button
                                        key={p}
                                        type="button"
                                        onClick={() => setNewProjectPriority(p)}
                                        className={`px-2 py-1 text-xs rounded-full border transition-colors ${newProjectPriority === p
                                            ? 'bg-indigo-100 border-indigo-200 text-indigo-700'
                                            : 'bg-white border-zinc-200 text-zinc-600 hover:bg-zinc-50'
                                            }`}
                                    >
                                        {p}
                                    </button>
                                ))}
                            </div>

                            <div className="mt-auto flex gap-2">
                                <button
                                    type="submit"
                                    disabled={!newProjectTitle.trim()}
                                    className="flex-1 bg-indigo-600 text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 disabled:opacity-50"
                                >
                                    Create
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsCreating(false)}
                                    className="px-3 py-2 text-zinc-500 hover:text-zinc-700 hover:bg-zinc-100 rounded-md"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                        </form>
                    </div>
                ) : (
                    <button
                        onClick={() => setIsCreating(true)}
                        className="group flex flex-col items-center justify-center p-6 border-2 border-dashed border-zinc-300 rounded-xl hover:border-indigo-400 hover:bg-indigo-50/50 transition-all h-40 md:h-full min-h-[160px]"
                    >
                        <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center mb-3 group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors">
                            <Plus size={24} className="text-zinc-400 group-hover:text-indigo-600" />
                        </div>
                        <span className="font-medium text-zinc-500 group-hover:text-indigo-600">Create New Project</span>
                    </button>
                )}

                {/* Project Cards */}
                {clientProjects.map((project) => (
                    <ProjectCard
                        key={project.id}
                        project={project}
                        taskCount={tasks.filter(t => t.projectId === project.id).length}
                    />
                ))}
            </div>

            <ConfirmModal
                isOpen={isDeleteClientModalOpen}
                onClose={() => setIsDeleteClientModalOpen(false)}
                onConfirm={handleDeleteClient}
                title="Delete Client"
                description={`Are you sure you want to delete "${client.name}"? All projects and tasks associated with this client will also be deleted permanently.`}
                confirmText="Delete Client"
                variant="danger"
            />
        </div>
    );
}
