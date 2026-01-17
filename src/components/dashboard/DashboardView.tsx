'use client';

import { useStore } from '@/store/useStore';
import { useMounted } from '@/hooks/useMounted';
import { Badge } from '@/components/ui/Badge';
import { formatDate } from '@/lib/utils';
import Link from 'next/link';
import { ArrowRight, AlertCircle, CheckCircle2, FlaskConical, Clock } from 'lucide-react';

export function DashboardView() {
    const mounted = useMounted();
    const { clients, projects, tasks } = useStore();

    if (!mounted) return null;

    const activeProjects = projects.length;
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.status === 'done').length;
    const pendingTasks = totalTasks - completedTasks;
    const overdueTasks = tasks.filter(t => t.dueDate && new Date(t.dueDate) < new Date() && t.status !== 'done');

    // Recent projects (last 5 created)
    const recentProjects = [...projects].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

    return (
        <div className="p-8 h-full overflow-y-auto">
            <header className="mb-10">
                <h1 className="text-4xl font-extrabold text-foreground tracking-tight mb-2">Dashboard</h1>
                <p className="text-lg text-gray-500">Overview of your productivity.</p>
            </header>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <div className="bg-blue-500 rounded-lg p-6 text-white transition-transform hover:scale-105 duration-200">
                    <div className="flex items-center gap-3 mb-2 opacity-90">
                        <FlaskConical size={24} strokeWidth={2.5} />
                        <span className="text-sm font-bold tracking-wide uppercase">Active Projects</span>
                    </div>
                    <span className="text-5xl font-extrabold">{activeProjects}</span>
                </div>

                <div className="bg-emerald-500 rounded-lg p-6 text-white transition-transform hover:scale-105 duration-200">
                    <div className="flex items-center gap-3 mb-2 opacity-90">
                        <CheckCircle2 size={24} strokeWidth={2.5} />
                        <span className="text-sm font-bold tracking-wide uppercase">Completed Tasks</span>
                    </div>
                    <span className="text-5xl font-extrabold">{completedTasks}</span>
                </div>

                <div className="bg-amber-500 rounded-lg p-6 text-white transition-transform hover:scale-105 duration-200">
                    <div className="flex items-center gap-3 mb-2 opacity-90">
                        <Clock size={24} strokeWidth={2.5} />
                        <span className="text-sm font-bold tracking-wide uppercase">Pending Tasks</span>
                    </div>
                    <span className="text-5xl font-extrabold">{pendingTasks}</span>
                </div>

                <div className="bg-gray-100 rounded-lg p-6 text-gray-900 transition-transform hover:scale-105 duration-200">
                    <div className="flex items-center gap-3 mb-2 text-red-600">
                        <AlertCircle size={24} strokeWidth={2.5} />
                        <span className="text-sm font-bold tracking-wide uppercase">Overdue Tasks</span>
                    </div>
                    <span className="text-5xl font-extrabold text-red-600">{overdueTasks.length}</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Projects */}
                <div>
                    <h2 className="font-bold text-xl text-gray-900 mb-4 tracking-tight">Recent Projects</h2>
                    <div className="space-y-4">
                        {recentProjects.length > 0 ? recentProjects.map(project => {
                            const client = clients.find(c => c.id === project.clientId);
                            const pTasks = tasks.filter(t => t.projectId === project.id);
                            const done = pTasks.filter(t => t.status === 'done').length;
                            const total = pTasks.length;
                            const progress = total > 0 ? Math.round((done / total) * 100) : 0;

                            return (
                                <Link key={project.id} href={`/project/${project.id}`} className="group block bg-white rounded-lg p-6 transition-all duration-200 hover:scale-[1.02] hover:bg-gray-50 border-l-4 border-transparent hover:border-blue-500">
                                    <div className="flex justify-between items-center mb-3">
                                        <span className="font-bold text-lg text-gray-900 group-hover:text-blue-600 transition-colors">{project.title}</span>
                                        <span className="text-xs font-semibold text-gray-400 bg-gray-100 px-2 py-1 rounded">{formatDate(project.createdAt)}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <div className="flex items-center gap-2 text-sm text-gray-500">
                                            <span
                                                className="w-3 h-3 rounded-full"
                                                style={{ backgroundColor: client?.avatarColor }}
                                            />
                                            <span className="font-medium">{client?.name || 'Unknown Client'}</span>
                                        </div>
                                        {/* Progress Bar Style Badge */}
                                        <div className="flex items-center gap-2">
                                            <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                                                <div className="h-full bg-emerald-500" style={{ width: `${progress}%` }} />
                                            </div>
                                            <span className="text-xs font-bold text-emerald-600">{progress}%</span>
                                        </div>
                                    </div>
                                </Link>
                            );
                        }) : (
                            <div className="p-8 text-center text-gray-500 bg-gray-50 rounded-lg">No projects found.</div>
                        )}
                    </div>
                </div>

                {/* Overdue Tasks List */}
                <div>
                    <h2 className="font-bold text-xl text-gray-900 mb-4 tracking-tight flex items-center gap-2">
                        Overdue Tasks
                        {overdueTasks.length > 0 && (
                            <span className="bg-red-100 text-red-600 text-xs px-2 py-0.5 rounded-full">{overdueTasks.length}</span>
                        )}
                    </h2>
                    <div className="space-y-4">
                        {overdueTasks.length > 0 ? overdueTasks.map(task => {
                            const project = projects.find(p => p.id === task.projectId);
                            return (
                                <Link key={task.id} href={`/project/${task.projectId}`} className="group block bg-white rounded-lg p-6 border-l-4 border-red-500 hover:bg-red-50 transition-all duration-200 hover:scale-[1.02]">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="font-bold text-gray-900 group-hover:text-red-700 transition-colors">{task.content}</p>
                                            <p className="text-sm text-gray-500 mt-1">{project?.title}</p>
                                        </div>
                                        <span className="text-xs font-bold text-red-600 uppercase tracking-wider">
                                            {task.dueDate ? formatDate(task.dueDate) : 'Overdue'}
                                        </span>
                                    </div>
                                </Link>
                            );
                        }) : (
                            <div className="p-12 text-center text-gray-500 bg-white rounded-lg flex flex-col items-center justify-center">
                                <CheckCircle2 size={48} className="text-emerald-500 mb-4" strokeWidth={1.5} />
                                <p className="font-medium text-lg text-gray-900">All caught up!</p>
                                <p className="text-sm">No overdue tasks.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
