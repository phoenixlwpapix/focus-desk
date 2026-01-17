'use client';

import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Task, TaskStatus } from '@/types';
import { TaskCard } from './TaskCard';
import { cn } from '@/lib/utils';
import { Plus } from 'lucide-react';

interface ColumnProps {
    id: TaskStatus;
    title: string;
    tasks: Task[];
    onAddTask: (status: TaskStatus) => void;
    onEditTask?: (task: Task) => void;
    onDeleteTask?: (taskId: string) => void;
}

const statusColors: Record<TaskStatus, string> = {
    backlog: 'bg-gray-100 border-none', // Muted
    doing: 'bg-blue-50 border-none',
    waiting: 'bg-amber-50 border-none',
    done: 'bg-emerald-50 border-none'
};

const statusHeader: Record<TaskStatus, string> = {
    backlog: 'text-gray-600',
    doing: 'text-blue-700',
    waiting: 'text-amber-700',
    done: 'text-emerald-700'
};

export function Column({ id, title, tasks, onAddTask, onEditTask, onDeleteTask }: ColumnProps) {
    const { setNodeRef } = useDroppable({ id });

    return (
        <div className="flex flex-col h-full min-w-[300px] w-80">
            {/* Header as a block or clean text? Prompt says "Bold background colors define sections" but columns are usually containers. 
                 Let's keep it clean but bold props. */}
            <div className={`flex items-center justify-between mb-4 p-3 rounded-md ${statusColors[id]}`}>
                <h3 className={`font-bold text-sm uppercase tracking-widest flex items-center gap-3 ${statusHeader[id]}`}>
                    {title}
                    <span className="bg-white/50 px-2 py-0.5 rounded text-xs font-extrabold opacity-80">
                        {tasks.length}
                    </span>
                </h3>
                <button
                    onClick={() => onAddTask(id)}
                    className={`p-1 hover:bg-white/50 rounded transition-colors ${statusHeader[id]} opacity-70 hover:opacity-100`}
                >
                    <Plus size={18} strokeWidth={3} />
                </button>
            </div>

            <div
                ref={setNodeRef}
                className="flex-1 rounded-xl flex flex-col gap-3 overflow-y-auto max-h-full pb-4"
            >
                <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
                    {tasks.map((task) => (
                        <TaskCard
                            key={task.id}
                            task={task}
                            onEdit={onEditTask}
                            onDelete={onDeleteTask}
                        />
                    ))}
                </SortableContext>

                {tasks.length === 0 && (
                    <div className="h-24 flex items-center justify-center text-zinc-300 text-sm italic border-2 border-dashed border-zinc-200/50 rounded-lg">
                        Empty
                    </div>
                )}
            </div>
        </div>
    );
}
