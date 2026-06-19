import type { Metadata } from "next";
import type { ReactNode } from "react";
import SubNavbar from "../../../components/subnavbar/subnavbar";
import { getGallery } from "../../../lib/gallery";
import GaleriClient from "./galeri-client";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: "Galeri | TK & Kober Zaid Bin Tsabit Bandung",
    description:
    "Galeri foto dan video kegiatan di TK & Kober Zaid Bin Tsabit Bandung.",
};

function SectionContainer({
    children,
    className = "",
    id,
}: Readonly<{
    children: ReactNode;
    className?: string;
    id?: string;
}>) {
    return (
        <section id={id} className={`px-6 md:px-16 lg:px-24 xl:px-36 ${className}`}>
            <div>{children}</div>
        </section>
    );
}

function BodyText({ children }: Readonly<{ children: ReactNode }>) {
    return (
        <p className="text-justify text-sm leading-7 text-slate-950 md:text-[15px]">
            {children}
        </p>
    );
}

export default async function GaleriPage() {
    const galleries = await getGallery();

    return (
        <section className="w-full overflow-hidden bg-[var(--background)] font-sans">
            <div className="relative flex min-h-[230px] items-end bg-neutral-300 px-6 pb-9 md:min-h-[270px] md:px-16 md:pb-11 lg:px-24 xl:px-36">
                <div className="absolute inset-0 bg-gradient-to-b from-neutral-200 via-neutral-400 to-black/85" />
                <div className="relative z-10 mx-auto w-full">
                    <h1 className="text-3xl font-bold text-white md:text-4xl">
                        Berita & Galeri
                    </h1>
                </div>
            </div>
            
            <SubNavbar section="kabar" ariaLabel="Navigasi Kabar" />

            <SectionContainer
                id="galeri"
                className="bg-[var(--background)] pb-28 pt-14 md:pb-40 md:pt-16 lg:pb-48"
            >
                <GaleriClient galleries={galleries} />
            </SectionContainer>
        </section>
    );
}