'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, Plus, FolderKanban, Settings } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { useMounted } from '@/hooks/useMounted';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export function Sidebar() {
    const pathname = usePathname();
    const mounted = useMounted();
    const { clients, addClient } = useStore();
    const [isCreating, setIsCreating] = useState(false);
    const [newClientName, setNewClientName] = useState('');

    const handleCreateClient = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newClientName.trim()) return;
        addClient({
            name: newClientName,
            status: 'active',
            note: ''
        });
        setNewClientName('');
        setIsCreating(false);
    };

    if (!mounted) return <div className="w-64 h-screen bg-zinc-900 flex-shrink-0" />; // Skeleton or empty state

    return (
        <aside className="w-64 h-screen bg-gray-900 text-gray-300 flex flex-col flex-shrink-0">
            <div className="p-6">
                <h1 className="text-xl font-bold text-white flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                        <FolderKanban className="text-blue-600" size={20} strokeWidth={2.5} />
                    </div>
                    Focus Desk
                </h1>
            </div>

            <nav className="flex-1 px-4 space-y-2">
                <Link
                    href="/dashboard"
                    className={cn(
                        "flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-md transition-all duration-200",
                        pathname === "/dashboard"
                            ? "bg-blue-600 text-white"
                            : "hover:bg-gray-800 hover:text-white hover:translate-x-1"
                    )}
                >
                    <LayoutDashboard size={20} strokeWidth={2} />
                    Dashboard
                </Link>

                <div className="pt-8 pb-3 px-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                            Clients
                        </h2>
                        <button
                            onClick={() => setIsCreating(true)}
                            className="text-gray-500 hover:text-white transition-colors"
                        >
                            <Plus size={16} strokeWidth={3} />
                        </button>
                    </div>
                </div>

                {isCreating && (
                    <form onSubmit={handleCreateClient} className="px-4 mb-2">
                        <input
                            autoFocus
                            type="text"
                            placeholder="Client Name..."
                            className="w-full bg-gray-800 border-none rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-500"
                            value={newClientName}
                            onChange={(e) => setNewClientName(e.target.value)}
                            onBlur={() => !newClientName && setIsCreating(false)}
                        />
                    </form>
                )}

                <div className="space-y-1">
                    {clients.map((client) => {
                        const isActive = pathname.startsWith(`/client/${client.id}`);
                        return (
                            <Link
                                key={client.id}
                                href={`/client/${client.id}`}
                                className={cn(
                                    "flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-md transition-all duration-200 group",
                                    isActive
                                        ? "bg-gray-800 text-white"
                                        : "hover:bg-gray-800 hover:text-white hover:translate-x-1"
                                )}
                            >
                                <div
                                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                                    style={{ backgroundColor: client.avatarColor }}
                                />
                                <span className="truncate">{client.name}</span>
                                {client.status === 'archived' && (
                                    <span className="ml-auto text-xs text-gray-600">Archived</span>
                                )}
                            </Link>
                        );
                    })}

                    {clients.length === 0 && !isCreating && (
                        <div className="px-4 py-6 text-xs text-gray-600 text-center border-2 border-dashed border-gray-800 rounded-md mx-4">
                            No clients yet. <br /> Click + to add.
                        </div>
                    )}
                </div>
            </nav>

            <div className="p-4">
                <button className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-400 hover:text-white w-full rounded-md hover:bg-gray-800 transition-all duration-200 hover:translate-x-1">
                    <Settings size={20} strokeWidth={2} />
                    Settings
                </button>
            </div>
        </aside>
    );
}
