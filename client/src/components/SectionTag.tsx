import { cn } from "@/lib/utils";

interface SectionTagProps {
    children: React.ReactNode;
    className?: string;
    dotColor?: 'green' | 'teal';
}

export function SectionTag({ children, className, dotColor }: SectionTagProps) {
    return (
        <div className={cn(
            "inline-flex items-center gap-2 rounded-full border border-[#E67E22]/30 bg-[#E67E22]/10 px-3 py-1.5",
            className
        )}>
            {dotColor === 'green' && (
                <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
            )}
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E67E22] font-display">
                {children}
            </span>
        </div>
    );
}
