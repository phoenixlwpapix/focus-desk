'use client';

import { useState, useMemo, useEffect } from 'react';
import {
    DndContext,
    DragOverlay,
    defaultDropAnimationSideEffects,
    DragStartEvent,
    DragEndEvent,
    useSensor,
    useSensors,
    PointerSensor,
    KeyboardSensor
} from '@dnd-kit/core';
import { arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { useStore } from '@/store/useStore';
import { Task, TaskStatus, Priority } from '@/types';
import { Column } from './Column';
import { TaskCard } from './TaskCard';
import { ConfirmModal } from '@/components/ui/ConfirmModal';
import { useMounted } from '@/hooks/useMounted';
import { createPortal } from 'react-dom';
import { Plus, ArrowLeft, X, Pencil, Trash2, Check } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface KanbanBoardProps {
    projectId: string;
}

const columns: { id: TaskStatus; title: string }[] = [
    { id: 'backlog', title: 'Backlog' },
    { id: 'doing', title: 'Doing' },
    { id: 'waiting', title: 'Waiting' },
    { id: 'done', title: 'Done' }
];

export function KanbanBoard({ projectId }: KanbanBoardProps) {
    const mounted = useMounted();
    const router = useRouter();
    const { tasks, projects, moveTask, addTask, updateTask, deleteTask, updateProject, deleteProject } = useStore();
    const project = projects.find(p => p.id === projectId);

    const [activeTask, setActiveTask] = useState<Task | null>(null);
    const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
    const [taskToDelete, setTaskToDelete] = useState<string | null>(null);

    // Project Editing State
    const [isEditingProject, setIsEditingProject] = useState(false);
    const [projectTitleInput, setProjectTitleInput] = useState('');
    const [isDeleteProjectModalOpen, setIsDeleteProjectModalOpen] = useState(false);

    // Form State
    const [editingTask, setEditingTask] = useState<Task | null>(null);
    const [taskContent, setTaskContent] = useState('');
    const [taskStatus, setTaskStatus] = useState<TaskStatus>('backlog');
    const [taskPriority, setTaskPriority] = useState<Priority>('medium');
    const [taskTags, setTaskTags] = useState<string>(''); // Comma separated for input

    const projectTasks = useMemo(() =>
        tasks.filter(t => t.projectId === projectId),
        [tasks, projectId]
    );

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 5, // Prevent accidental drags
            },
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    useEffect(() => {
        if (isTaskModalOpen) {
            if (editingTask) {
                setTaskContent(editingTask.content);
                setTaskStatus(editingTask.status);
                setTaskPriority(editingTask.priority);
                setTaskTags(editingTask.tags.join(', '));
            } else {
                // Keep status if set by "Add Task" button on column, otherwise defaults
                setTaskContent('');
                setTaskPriority('medium');
                setTaskTags('');
            }
        }
    }, [isTaskModalOpen, editingTask]);

    if (!mounted) return null;
    if (!project) return <div className="p-8">Project not found.</div>;

    const tasksByStatus = {
        backlog: projectTasks.filter(t => t.status === 'backlog'),
        doing: projectTasks.filter(t => t.status === 'doing'),
        waiting: projectTasks.filter(t => t.status === 'waiting'),
        done: projectTasks.filter(t => t.status === 'done'),
    };

    const handleDragStart = (event: DragStartEvent) => {
        const task = projectTasks.find(t => t.id === event.active.id);
        if (task) setActiveTask(task);
    };

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;

        if (!over) {
            setActiveTask(null);
            return;
        }

        const activeId = active.id as string;
        const overId = over.id as string;

        // Find the container (column) we dropped over
        // If over a task, find its status
        const overTask = projectTasks.find(t => t.id === overId);
        let newStatus: TaskStatus | undefined;

        if (overTask) {
            newStatus = overTask.status;
        } else {
            // Did we drop directly on a column?
            if (columns.some(c => c.id === overId)) {
                newStatus = overId as TaskStatus;
            }
        }

        if (newStatus && activeTask && activeTask.status !== newStatus) {
            moveTask(activeId, newStatus);
        }

        setActiveTask(null);
    };

    const handleSaveTask = (e: React.FormEvent) => {
        e.preventDefault();
        if (!taskContent.trim()) return;

        const tagsArray = taskTags.split(',').map(t => t.trim()).filter(Boolean);

        if (editingTask) {
            updateTask(editingTask.id, {
                content: taskContent,
                status: taskStatus,
                priority: taskPriority,
                tags: tagsArray
            });
        } else {
            addTask({
                content: taskContent,
                status: taskStatus,
                priority: taskPriority,
                tags: tagsArray,
                projectId
            }, projectId);
        }

        setIsTaskModalOpen(false);
        setEditingTask(null);
    };

    const openAddTask = (status: TaskStatus) => {
        setEditingTask(null);
        setTaskStatus(status);
        setIsTaskModalOpen(true);
    };

    const openEditTask = (task: Task) => {
        setEditingTask(task);
        setIsTaskModalOpen(true);
    };


    const handleDeleteTask = (taskId: string) => {
        setTaskToDelete(taskId);
    };

    const confirmDelete = () => {
        if (taskToDelete) {
            deleteTask(taskToDelete);
            setTaskToDelete(null);
        }
    };

    const handleSaveProjectTitle = () => {
        if (projectTitleInput.trim() && project) {
            updateProject(project.id, { title: projectTitleInput.trim() });
            setIsEditingProject(false);
        }
    };

    const startEditingProject = () => {
        if (project) {
            setProjectTitleInput(project.title);
            setIsEditingProject(true);
        }
    };

    const handleDeleteProject = () => {
        if (project) {
            deleteProject(project.id);
            router.push(`/client/${project.clientId}`);
        }
    };

    return (
        <div className="h-full flex flex-col bg-zinc-50">
            {/* Header */}
            <header className="px-8 py-6 bg-white flex items-center justify-between z-10 border-b border-gray-100">
                <div className="flex items-center gap-6">
                    <Link href={`/client/${project.clientId}`} className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors">
                        <ArrowLeft size={24} strokeWidth={2.5} />
                    </Link>
                    <div className="flex flex-col">
                        {isEditingProject ? (
                            <div className="flex items-center gap-2">
                                <input
                                    autoFocus
                                    type="text"
                                    value={projectTitleInput}
                                    onChange={(e) => setProjectTitleInput(e.target.value)}
                                    className="text-3xl font-extrabold text-foreground bg-white border-b-2 border-blue-500 focus:outline-none px-1 py-0 min-w-[200px]"
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') handleSaveProjectTitle();
                                        if (e.key === 'Escape') setIsEditingProject(false);
                                    }}
                                />
                                <button
                                    onClick={handleSaveProjectTitle}
                                    className="p-1.5 text-green-600 hover:bg-green-50 rounded-md transition-colors"
                                >
                                    <Check size={20} />
                                </button>
                                <button
                                    onClick={() => setIsEditingProject(false)}
                                    className="p-1.5 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </div>
                        ) : (
                            <div className="group flex items-center gap-3">
                                <h1 className="text-3xl font-extrabold text-foreground tracking-tight leading-tight mb-1">
                                    {project.title}
                                </h1>
                                <div className="opacity-0 group-hover:opacity-100 flex items-center gap-1 transition-opacity">
                                    <button
                                        onClick={startEditingProject}
                                        className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                                        title="Rename Project"
                                    >
                                        <Pencil size={18} />
                                    </button>
                                    <button
                                        onClick={() => setIsDeleteProjectModalOpen(true)}
                                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                                        title="Delete Project"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        )}
                        <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">Kanban Board</p>
                    </div>
                </div>
            </header>

            {/* Board */}
            <div className="flex-1 overflow-x-auto overflow-y-hidden">
                <DndContext
                    sensors={sensors}
                    onDragStart={handleDragStart}
                    onDragEnd={handleDragEnd}
                >
                    <div className="h-full flex gap-6 p-6 min-w-max">
                        {columns.map(col => (
                            <Column
                                key={col.id}
                                id={col.id}
                                title={col.title}
                                tasks={tasksByStatus[col.id]}
                                onAddTask={openAddTask}
                                onEditTask={openEditTask}
                                onDeleteTask={handleDeleteTask}
                            />
                        ))}
                    </div>

                    {typeof window !== 'undefined' && createPortal(
                        <DragOverlay>
                            {activeTask ? (
                                <TaskCard task={activeTask} />
                            ) : null}
                        </DragOverlay>,
                        document.body
                    )}
                </DndContext>
            </div>

            {/* Task Modal */}
            {isTaskModalOpen && (
                <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl w-full max-w-lg p-8 border border-gray-100 shadow-2xl relative" onClick={e => e.stopPropagation()}>
                        <button
                            onClick={() => setIsTaskModalOpen(false)}
                            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-50 transition-colors"
                        >
                            <X size={20} />
                        </button>

                        <h3 className="text-2xl font-bold mb-6 text-foreground">
                            {editingTask ? 'Edit Task' : 'Add Task'}
                        </h3>

                        <form onSubmit={handleSaveTask} className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                                <textarea
                                    autoFocus
                                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none h-32"
                                    placeholder="What needs to be done?"
                                    value={taskContent}
                                    onChange={e => setTaskContent(e.target.value)}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Priority</label>
                                    <div className="flex bg-gray-50 p-1 rounded-lg border border-gray-200">
                                        {(['low', 'medium', 'high'] as Priority[]).map((p) => (
                                            <button
                                                key={p}
                                                type="button"
                                                onClick={() => setTaskPriority(p)}
                                                className={`flex-1 capitalize text-sm font-medium py-1.5 rounded-md transition-all ${taskPriority === p
                                                    ? 'bg-white text-gray-900 shadow-sm'
                                                    : 'text-gray-500 hover:text-gray-900'
                                                    }`}
                                            >
                                                {p}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Status</label>
                                    <select
                                        value={taskStatus}
                                        onChange={e => setTaskStatus(e.target.value as TaskStatus)}
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                                    >
                                        {columns.map(col => (
                                            <option key={col.id} value={col.id}>{col.title}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Tags</label>
                                <input
                                    type="text"
                                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                                    placeholder="design, bug, urgent (comma separated)"
                                    value={taskTags}
                                    onChange={e => setTaskTags(e.target.value)}
                                />
                            </div>

                            <div className="flex justify-end gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setIsTaskModalOpen(false)}
                                    className="px-6 py-2.5 text-gray-600 hover:bg-gray-100 rounded-lg font-bold transition-transform active:scale-95"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={!taskContent.trim()}
                                    className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:hover:bg-blue-600 font-bold shadow-lg shadow-blue-200 transition-all hover:scale-105 active:scale-95"
                                >
                                    {editingTask ? 'Save Changes' : 'Create Task'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <ConfirmModal
                isOpen={!!taskToDelete}
                onClose={() => setTaskToDelete(null)}
                onConfirm={confirmDelete}
                title="Delete Task"
                description="Are you sure you want to delete this task? This action cannot be undone."
                confirmText="Delete"
                variant="danger"
            />

            <ConfirmModal
                isOpen={isDeleteProjectModalOpen}
                onClose={() => setIsDeleteProjectModalOpen(false)}
                onConfirm={handleDeleteProject}
                title="Delete Project"
                description={`Are you sure you want to delete "${project.title}"? All tasks in this project will also be deleted permanently.`}
                confirmText="Delete Project"
                variant="danger"
            />
        </div>
    );
}
