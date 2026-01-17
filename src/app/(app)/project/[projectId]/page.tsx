import { KanbanBoard } from '@/components/kanban/KanbanBoard';

interface PageProps {
    params: Promise<{ projectId: string }>;
}

export default async function ProjectPage({ params }: PageProps) {
    const { projectId } = await params;
    return <KanbanBoard projectId={projectId} />;
}
