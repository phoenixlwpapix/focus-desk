import { cn } from '@/lib/utils'; // Fixed reference to utils

interface BadgeProps {
    children: React.ReactNode;
    variant?: 'default' | 'outline' | 'secondary' | 'accent' | 'destructive';
    className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
    const variants = {
        default: 'bg-blue-600 text-white',
        secondary: 'bg-gray-100 text-gray-800',
        outline: 'bg-transparent border-2 border-gray-300 text-gray-700',
        accent: 'bg-amber-100 text-amber-800',
        destructive: 'bg-red-100 text-red-700'
    };

    return (
        <div className={cn("inline-flex items-center rounded-md px-2 py-0.5 text-xs font-bold uppercase tracking-wider transition-colors border-transparent", variants[variant], className)}>
            {children}
        </div>
    );
}
