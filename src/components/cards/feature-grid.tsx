"use client";

import { useRef, useState, useEffect } from "react";
import FeatureCard from "./feature-card";

export interface FeatureItem {
    title: string;
    description: string;
    image?: string;
    badgeText?: string;
}

interface FeatureGridProps {
    title?: string;
    titleClassName?: string;
    subtitle?: string;
    subtitleClassName?: string;
    items: FeatureItem[];
    columns?: 2 | 3 | 4;
    variant?: "default" | "bordered" | "image" | "dark";
    scrollable?: boolean;
    buttonPosition?: "header" | "side";
    noBorder?: boolean;
    className?: string;
    startIndex?: number;
}

export function FeatureGrid({
    title,
    titleClassName = "text-[var(--foreground)]",
    subtitle,
    subtitleClassName = "text-slate-600",
    items,
    columns = 3,
    variant = "default",
    scrollable = false,
    buttonPosition = "header",
    noBorder = false,
    className = "",
    startIndex = 0,
}: Readonly<FeatureGridProps>) {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [isMounted, setIsMounted] = useState(false);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const checkScroll = () => {
        if (!scrollContainerRef.current) return;
        const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
        setCanScrollLeft(scrollLeft > 10);
        setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    };

    useEffect(() => {
        setIsMounted(true);
        checkScroll();
    }, [items]);

    const scroll = (direction: "left" | "right") => {
        if (!scrollContainerRef.current) return;
        const scrollAmount = scrollContainerRef.current.clientWidth * 0.75;
        scrollContainerRef.current.scrollBy({
            left: direction === "left" ? -scrollAmount : scrollAmount,
            behavior: "smooth",
        });
    };

    const isLeftDisabled = isMounted ? !canScrollLeft : true;
    const isRightDisabled = isMounted ? !canScrollRight : false;

    const renderNavButtons = () => (
        <div className="flex items-center gap-2 shrink-0">
            <button
                type="button"
                onClick={() => scroll("left")}
                disabled={isLeftDisabled}
                suppressHydrationWarning
                aria-label="Geser ke kiri"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[var(--accent)] text-[var(--foreground)] shadow-xs transition-transform hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:scale-100"
            >
                <svg className="h-5 w-5 stroke-[2.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
            </button>
            <button
                type="button"
                onClick={() => scroll("right")}
                disabled={isRightDisabled}
                suppressHydrationWarning
                aria-label="Geser ke kanan"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[var(--accent)] text-[var(--foreground)] shadow-xs transition-transform hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:scale-100"
            >
                <svg className="h-5 w-5 stroke-[2.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
            </button>
        </div>
    );

    if (scrollable) {
        return (
            <div className={`relative w-full ${className}`}>
                {/* Header Row: Title & Subtitle on left, Nav Buttons on right in ONE line */}
                {(title || subtitle || (buttonPosition === "header" && scrollable)) && (
                    <div className="flex items-end justify-between gap-4 mb-6">
                        <div>
                            {title && (
                                <h3 className={`text-xl font-bold md:text-2xl ${titleClassName}`}>
                                    {title}
                                </h3>
                            )}
                            {subtitle && (
                                <p className={`mt-1.5 text-sm ${subtitleClassName}`}>
                                    {subtitle}
                                </p>
                            )}
                        </div>
                        {buttonPosition === "header" && renderNavButtons()}
                    </div>
                )}

                {/* Track Container */}
                <div className="relative">
                    {buttonPosition === "side" && (
                        <>
                            <button
                                type="button"
                                onClick={() => scroll("left")}
                                disabled={isLeftDisabled}
                                suppressHydrationWarning
                                aria-label="Geser ke kiri"
                                className="absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[var(--accent)] text-[var(--foreground)] shadow-md transition-transform hover:scale-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-0"
                            >
                                <svg className="h-5 w-5 stroke-[2.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>
                            <button
                                type="button"
                                onClick={() => scroll("right")}
                                disabled={isRightDisabled}
                                suppressHydrationWarning
                                aria-label="Geser ke kanan"
                                className="absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[var(--accent)] text-[var(--foreground)] shadow-md transition-transform hover:scale-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-0"
                            >
                                <svg className="h-5 w-5 stroke-[2.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </>
                    )}

                    {/* Horizontal Scroll Track */}
                    <div
                        ref={scrollContainerRef}
                        onScroll={checkScroll}
                        className="flex gap-5 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scroll-smooth"
                        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                    >
                        {items.map((item, index) => (
                            <div
                                key={item.title}
                                className="w-[280px] shrink-0 snap-start sm:w-[320px] lg:w-[340px]"
                            >
                                <FeatureCard
                                    title={item.title}
                                    description={item.description}
                                    image={item.image}
                                    badgeText={item.badgeText}
                                    index={startIndex + index}
                                    variant={variant}
                                    noBorder={noBorder}
                                    className="h-full"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    const gridColsClass = {
        2: "sm:grid-cols-2",
        3: "sm:grid-cols-2 lg:grid-cols-3",
        4: "sm:grid-cols-2 lg:grid-cols-4",
    }[columns];

    return (
        <div className={`w-full ${className}`}>
            {(title || subtitle) && (
                <div className="mb-6">
                    {title && (
                        <h3 className={`text-xl font-bold md:text-2xl ${titleClassName}`}>
                            {title}
                        </h3>
                    )}
                    {subtitle && (
                        <p className={`mt-1.5 text-sm ${subtitleClassName}`}>
                            {subtitle}
                        </p>
                    )}
                </div>
            )}
            <div className={`grid gap-5 ${gridColsClass}`}>
                {items.map((item, index) => (
                    <FeatureCard
                        key={item.title}
                        title={item.title}
                        description={item.description}
                        image={item.image}
                        badgeText={item.badgeText}
                        index={startIndex + index}
                        variant={variant}
                        noBorder={noBorder}
                    />
                ))}
            </div>
        </div>
    );
}

export default FeatureGrid;
