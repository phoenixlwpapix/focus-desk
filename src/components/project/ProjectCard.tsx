'use client';

import Link from 'next/link';
import { Project, Priority } from '@/types';
import { formatDate, cn } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { Calendar, ArrowRight } from 'lucide-react';

interface ProjectCardProps {
    project: Project;
    taskCount: number;
}

const priorityColors: Record<Priority, 'default' | 'accent' | 'destructive' | 'secondary' | 'outline'> = {
    low: 'secondary',
    medium: 'accent',
    high: 'destructive'
};

export function ProjectCard({ project, taskCount }: ProjectCardProps) {
    return (
        <Link href={`/project/${project.id}`} className="block group">
            <div className="bg-white rounded-xl p-5 border border-zinc-200 shadow-sm hover:shadow-md hover:border-indigo-300 transition-all duration-200 h-full flex flex-col">
                <div className="flex justify-between items-start mb-3">
                    <Badge variant={priorityColors[project.priority]}>
                        {project.priority}
                    </Badge>
                    {project.dueDate && (
                        <span className={cn("text-xs flex items-center gap-1",
                            new Date(project.dueDate) < new Date() ? "text-red-500 font-medium" : "text-zinc-400"
                        )}>
                            <Calendar size={12} />
                            {formatDate(project.dueDate)}
                        </span>
                    )}
                </div>

                <h3 className="font-semibold text-lg text-zinc-900 mb-2 group-hover:text-indigo-600 transition-colors">
                    {project.title}
                </h3>

                <div className="mt-auto pt-4 flex items-center justify-between text-sm text-zinc-500">
                    <span>{taskCount} tasks</span>
                    <ArrowRight size={16} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </div>
            </div>
        </Link>
    );
}
