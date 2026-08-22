import { ReactNode } from "react";

export function BodyText({
    children,
    className = "",
}: Readonly<{ children: ReactNode; className?: string }>) {
    return (
        <p
            className={`text-justify text-sm leading-7 text-slate-700 md:text-[15px] ${className}`}
        >
            {children}
        </p>
    );
}