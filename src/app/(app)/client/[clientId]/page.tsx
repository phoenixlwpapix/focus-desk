import { ClientView } from '@/components/client/ClientView';

interface PageProps {
    params: Promise<{ clientId: string }>; // Updated for Next.js 15+ Params are Promises
}

export default async function ClientPage({ params }: PageProps) {
    const { clientId } = await params;
    return <ClientView clientId={clientId} />;
}
