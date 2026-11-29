import Link from '../link/link';
import type {
    AnchorHTMLAttributes,
    ButtonHTMLAttributes,
    ReactNode,
} from "react";

export type ButtonVariant =
    | "primary"
    | "secondary"
    | "outline"
    | "outline-light"
    | "ghost"
    | "danger";

export type ButtonSize = "sm" | "md" | "lg" | "icon";

const baseClasses =
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50";

const variantClasses: Record<ButtonVariant, string> = {
    primary:
        "bg-[var(--accent)] text-[var(--foreground)] shadow-sm hover:bg-[var(--accent-hover)]",
    secondary:
        "bg-[var(--foreground)] text-white shadow-sm hover:bg-[var(--foreground-hover)]",
    outline:
        "border-2 border-[var(--foreground)] bg-transparent text-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-white",
    "outline-light":
        "border-2 border-white/80 bg-transparent text-white hover:bg-white hover:text-[var(--foreground)]",
    ghost:
        "bg-transparent text-[var(--foreground)] hover:bg-[var(--foreground)]/10",
    danger:
        "bg-red-600 text-white shadow-sm hover:bg-red-700",
};

const sizeClasses: Record<ButtonSize, string> = {
    sm: "min-h-9 px-4 py-2 text-xs",
    md: "min-h-11 px-6 py-2.5 text-sm",
    lg: "min-h-12 px-8 py-3 text-base",
    icon: "h-11 w-11 p-0",
};

interface ButtonStyleOptions {
    variant?: ButtonVariant;
    size?: ButtonSize;
    fullWidth?: boolean;
    className?: string;
}

export function buttonClasses({
    variant = "primary",
    size = "md",
    fullWidth = false,
    className = "",
}: ButtonStyleOptions = {}) {
    return [
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        fullWidth ? "w-full" : "w-fit",
        className,
    ]
        .filter(Boolean)
        .join(" ");
}

export interface ButtonProps
    extends ButtonHTMLAttributes<HTMLButtonElement>,
        ButtonStyleOptions {
    children: ReactNode;
}

export function Button({
    children,
    variant = "primary",
    size = "md",
    fullWidth = false,
    className,
    type = "button",
    ...props
}: ButtonProps) {
    return (
        <button
            type={type}
            className={buttonClasses({
                variant,
                size,
                fullWidth,
                className,
            })}
            {...props}
        >
            {children}
        </button>
    );
}

export interface ButtonLinkProps
    extends AnchorHTMLAttributes<HTMLAnchorElement>,
        ButtonStyleOptions {
    href: string;
    children: ReactNode;
}

export function ButtonLink({
    href,
    children,
    variant = "primary",
    size = "md",
    fullWidth = false,
    className,
    ...props
}: ButtonLinkProps) {
    return (
        <Link
            href={href}
            className={buttonClasses({
                variant,
                size,
                fullWidth,
                className,
            })}
            {...props}
        >
            {children}
        </Link>
    );
}
