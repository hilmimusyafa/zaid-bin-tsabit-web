import type { ReactNode } from "react";

interface GradientBannerProps {
    children: ReactNode;
    imageSrc: string;
    imageAlt: string;
    imageWidth?: number;
    imageHeight?: number;
    imageHeightClass?: string;
    containerClassName?: string;
    showBottomSpace?: boolean;
    bottomSpaceClass?: string;
}

export function GradientBanner({
    children,
    imageSrc,
    imageAlt,
    imageWidth = 6000,
    imageHeight = 4000,
    imageHeightClass = "h-[260px] sm:h-[320px] lg:h-[370px]",
    containerClassName = "lg:grid-cols-2 lg:gap-16",
    showBottomSpace = false,
    bottomSpaceClass = "h-16 bg-white md:h-20",
}: Readonly<GradientBannerProps>) {
    return (
        <section>
            <div className="bg-[linear-gradient(to_bottom,var(--foreground)_0%,var(--foreground)_82%,var(--accent)_82%,var(--accent)_100%)]">
                <div className={`site-container section-spacing grid items-center gap-8 ${containerClassName}`}>
                    <div className="text-white  ">
                        {children}
                    </div>

                    <div className="-mb-20 overflow-hidden rounded-2xl bg-slate-200 shadow-[0_18px_50px_rgba(2,25,58,0.22)] md:-mb-24 lg:-my-24">
                        <img
                            loading="lazy"
                            decoding="async"
                            src={imageSrc}
                            alt={imageAlt}
                            width={imageWidth}
                            height={imageHeight}
                            className={`w-full object-cover ${imageHeightClass}`}
                        />
                    </div>
                </div>
            </div>
            {showBottomSpace && <div className={bottomSpaceClass} />}
        </section>
    );
}

export default GradientBanner;
