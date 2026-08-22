import type { ReactNode } from "react";

export function SectionTitle({ children }: Readonly<{ children: ReactNode }>) {
    return (
        <div className="flex items-center gap-4">
            <span
                aria-hidden="true"
                className="h-1 w-10 shrink-0 rounded-full bg-[var(--accent)]"
            />
            <h2 className="text-2xl font-bold text-[var(--foreground)] md:text-3xl">
                {children}
            </h2>
        </div>
    );
}