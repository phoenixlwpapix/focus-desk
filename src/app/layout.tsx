import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';

const outfit = Outfit({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'Focus Desk',
    description: 'Minimalist Kanban Project Management',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className={cn(outfit.className, "bg-zinc-50 text-foreground antialiased")}>
                {children}
            </body>
        </html>
    );
}
