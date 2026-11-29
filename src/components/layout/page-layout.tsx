import type { ReactNode } from "react";

interface PageSectionProps {
    children: ReactNode;
    className?: string;
    contentClassName?: string;
    id?: string;
    spacing?: "default" | "editorial" | "none";
}

export function PageSection({
    children,
    className = "",
    contentClassName = "",
    id,
    spacing = "default",
}: Readonly<PageSectionProps>) {
    const spacingClass = {
        default: "section-spacing",
        editorial: "editorial-section-spacing",
        none: "",
    }[spacing];

    return (
        <section id={id} className={className}>
            <div className={`site-container ${spacingClass} ${contentClassName}`}>
                {children}
            </div>
        </section>
    );
}

interface PageHeroProps {
    title: string;
    subtitle?: ReactNode;
    image: string;
}

interface PhotoPlaceholderProps {
    image: string;
    alt?: string;
    className?: string;
    flush?: boolean;
    variant?: "landscape" | "portrait" | "tile" | "wide";
}

export function PhotoPlaceholder({
    image,
    alt = "",
    className = "",
    flush = false,
    variant = "landscape",
}: Readonly<PhotoPlaceholderProps>) {
    const sizeClass = {
        landscape: "min-h-[260px] md:min-h-[320px]",
        portrait: "min-h-[360px] md:min-h-[440px]",
        tile: "min-h-[170px] md:min-h-[210px]",
        wide: "min-h-[220px] md:min-h-[360px]",
    }[variant];

    return (
        <img
            src={image}
            alt={alt}
            loading="lazy"
            decoding="async"
            className={`w-full object-cover object-center ${flush ? "" : "rounded-lg"} ${sizeClass} ${className}`}
        />
    );
}

export function PageHero({
    title,
    subtitle,
    image,
}: Readonly<PageHeroProps>) {
    return (
        <section className="relative h-[320px] overflow-hidden">
            {/* Background Image */}
            <img
                src={image}
                alt={title}
                fetchPriority="high"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-center"
            />

            {/* Shadow / Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />

            {/* Content */}
            <div className="relative z-10 flex h-full items-end">
                <div className="site-container pb-10 md:pb-14">
                    <h1 className="text-4xl font-bold text-white md:text-5xl">
                        {title}
                    </h1>

                    {subtitle && (
                        <div className="mt-3 text-white/90">
                            {subtitle}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
