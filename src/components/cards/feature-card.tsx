import Image from "next/image";

interface FeatureCardProps {
    title: string;
    description: string;
    index?: number;
    image?: string;
    badgeText?: string;
    variant?: "default" | "bordered" | "image" | "dark";
    noBorder?: boolean;
    className?: string;
}

export function FeatureCard({
    title,
    description,
    index,
    image,
    badgeText,
    variant = "default",
    noBorder = false,
    className = "",
}: Readonly<FeatureCardProps>) {
    const formattedIndex = index !== undefined ? String(index + 1).padStart(2, "0") : null;

    if (variant === "image" && image) {
        const borderClass = noBorder ? "" : "border border-slate-200";
        return (
            <article className={`group relative flex flex-col overflow-hidden rounded-2xl ${borderClass} bg-white shadow-sm transition-shadow hover:shadow-md ${className}`}>
                <div className="relative h-48 w-full overflow-hidden bg-[var(--foreground)]/10">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 z-10 h-1 bg-[var(--accent)]"
                    />
                    {formattedIndex && (
                        <span className="absolute bottom-3 left-3 rounded-md bg-black/60 px-2 py-0.5 text-xs font-bold text-white backdrop-blur-xs">
                            {formattedIndex}
                        </span>
                    )}
                    {badgeText && (
                        <span className="absolute top-3 right-3 rounded-full bg-[var(--accent)] px-2.5 py-0.5 text-xs font-extrabold text-[var(--foreground)] shadow-xs">
                            {badgeText}
                        </span>
                    )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                    <h4 className="font-bold text-[var(--foreground)]">
                        {title}
                    </h4>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                        {description}
                    </p>
                </div>
            </article>
        );
    }

    if (variant === "dark") {
        return (
            <article className={`relative flex flex-col justify-between rounded-2xl bg-[var(--foreground)] p-7 text-white shadow-sm ${className}`}>
                <div>
                    <div className="flex items-start justify-between gap-2">
                        <h5 className="font-bold text-[var(--accent)]">
                            {title}
                        </h5>
                        {badgeText && (
                            <span className="shrink-0 rounded-full bg-[var(--accent)] text-[var(--foreground)] px-2.5 py-0.5 text-[11px] font-extrabold tracking-wide uppercase shadow-xs">
                                {badgeText}
                            </span>
                        )}
                    </div>
                    <p className="mt-3 text-sm leading-6 text-white/80">
                        {description}
                    </p>
                </div>
            </article>
        );
    }

    const borderClass = variant === "bordered" && !noBorder ? "border border-slate-200" : "";

    return (
        <article className={`relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ${borderClass} ${className}`}>
            <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-[var(--accent)]"
            />
            <div className="flex items-start justify-between gap-2">
                <div>
                    {formattedIndex && (
                        <span className="text-xs font-bold text-slate-400">
                            {formattedIndex}
                        </span>
                    )}
                    <h4 className="mt-1 font-bold text-[var(--foreground)]">
                        {title}
                    </h4>
                </div>
                {badgeText && (
                    <span className="shrink-0 rounded-full bg-[var(--accent)]/20 text-[var(--foreground)] px-2.5 py-0.5 text-[11px] font-extrabold tracking-wide uppercase border border-[var(--accent)]/40">
                        {badgeText}
                    </span>
                )}
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-600">
                {description}
            </p>
        </article>
    );
}

export default FeatureCard;
