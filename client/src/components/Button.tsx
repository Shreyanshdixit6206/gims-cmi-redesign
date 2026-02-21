import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'outline' | 'ghost' | 'white';
    size?: 'sm' | 'md' | 'lg';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {

        const variants = {
            primary: "bg-[var(--color-primary)] text-white hover:bg-[var(--color-teal-dark)] transition-colors border border-transparent shadow-[0_4px_14px_0_rgba(0,168,150,0.39)] hover:shadow-[0_6px_20px_rgba(0,168,150,0.23)] hover:-translate-y-0.5",
            outline: "border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-teal-light)] transition-colors",
            ghost: "text-white border border-white/30 hover:bg-white/10 transition-colors",
            white: "bg-white text-[var(--color-primary)] hover:bg-gray-50 transition-colors shadow-md hover:shadow-lg hover:-translate-y-0.5",
        };

        const sizes = {
            sm: "px-4 py-2 text-sm",
            md: "px-6 py-3 text-base",
            lg: "px-8 py-4 text-lg font-medium",
        };

        return (
            <button
                ref={ref}
                className={cn(
                    "inline-flex items-center justify-center rounded-[10px] font-sans transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2",
                    variants[variant],
                    sizes[size],
                    className
                )}
                {...props}
            >
                {children}
            </button>
        );
    }
);
Button.displayName = "Button";

export { Button };
