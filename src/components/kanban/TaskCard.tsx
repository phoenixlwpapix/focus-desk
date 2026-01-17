'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Task, Priority } from '@/types';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { GripVertical, Pencil, Trash2 } from 'lucide-react';

interface TaskCardProps {
    task: Task;
    onEdit?: (task: Task) => void;
    onDelete?: (taskId: string) => void;
}

const priorityColors: Record<Priority, 'default' | 'accent' | 'destructive' | 'secondary'> = {
    low: 'secondary',
    medium: 'accent',
    high: 'destructive'
};

export function TaskCard({ task, onEdit, onDelete }: TaskCardProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging
    } = useSortable({ id: task.id, data: { task } });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    const handleEdit = (e: React.MouseEvent) => {
        e.stopPropagation();
        onEdit?.(task);
    };

    const handleDelete = (e: React.MouseEvent) => {
        e.stopPropagation();
        onDelete?.(task.id);
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className={cn(
                "bg-white p-4 rounded-lg group transition-all duration-200 relative touch-none",
                "hover:scale-[1.02] cursor-pointer",
                isDragging ? "opacity-50 scale-105 z-50 ring-2 ring-blue-500 rotate-2" : ""
            )}
        >
            {/* Action buttons - top right */}
            <div className="absolute top-3 right-3 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                    onClick={handleEdit}
                    className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                    title="Edit task"
                >
                    <Pencil size={14} />
                </button>
                <button
                    onClick={handleDelete}
                    className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                    title="Delete task"
                >
                    <Trash2 size={14} />
                </button>
                <div
                    {...attributes}
                    {...listeners}
                    className="p-1 text-gray-300 hover:text-gray-600 cursor-grab active:cursor-grabbing"
                >
                    <GripVertical size={16} />
                </div>
            </div>

            <div className="pr-20 mb-3">
                <p className="text-sm text-gray-900 font-bold leading-relaxed break-words">{task.content}</p>
            </div>

            <div className="flex items-center gap-2 mt-2 flex-wrap">
                {task.priority !== 'low' && (
                    <Badge variant={priorityColors[task.priority]} className="scale-90 origin-left">
                        {task.priority}
                    </Badge>
                )}
                {task.dueDate && (
                    <span className={cn(
                        "text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded flex items-center gap-1",
                        new Date(task.dueDate).getTime() < Date.now() && task.status !== 'done'
                            ? "text-red-700 bg-red-50"
                            : "text-gray-500 bg-gray-100"
                    )}>
                        {new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </span>
                )}
                {task.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">
                        #{tag}
                    </span>
                ))}
            </div>
        </div>
    );
}
