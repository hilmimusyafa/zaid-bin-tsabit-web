import type { Metadata } from "next";
import type { ReactNode } from "react";
import SubNavbar from "../../../components/subnavbar/subnavbar";
import BeritaCards from "../../../components/cards/cards";
import { getBeritaPublished } from "../../../actions/berita";

export const metadata: Metadata = {
    title: "Berita | TK & Kober Zaid Bin Tsabit Bandung",
    description:
        "Informasi dan berita terbaru seputar kegiatan pendidikan anak usia dini di TK & Kober Zaid Bin Tsabit Bandung.",
};

export const dynamic = "force-dynamic";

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

export default async function BeritaPage() {
    const beritas = await getBeritaPublished(15);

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
                id="berita"
                className="bg-[var(--background)] pb-28 pt-14 md:pb-40 md:pt-16 lg:pb-48"
            >
                <h2 className="text-2xl font-bold text-[var(--foreground)] md:text-3xl mb-16">
                    Berita
                </h2>

                {beritas.length === 0 ? (
                    <div className="py-20 text-center">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="mx-auto h-16 w-16 text-slate-200">
                            <path fillRule="evenodd" d="M4.125 3C3.089 3 2.25 3.84 2.25 4.875V18a3 3 0 003 3h15a3 3 0 01-3-3V4.875C17.25 3.839 16.41 3 15.375 3H4.125zM12 9.75a.75.75 0 000 1.5h1.5a.75.75 0 000-1.5H12zm-.75-2.25a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5H12a.75.75 0 01-.75-.75zM6 12.75a.75.75 0 000 1.5h7.5a.75.75 0 000-1.5H6zm-.75 3.75a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5H6a.75.75 0 01-.75-.75zM6 6.75a.75.75 0 00-.75.75v3c0 .414.336.75.75.75h3a.75.75 0 00.75-.75v-3A.75.75 0 009 6.75H6z" clipRule="evenodd" />
                            <path d="M18.75 6.75h1.875c.621 0 1.125.504 1.125 1.125V18a1.5 1.5 0 01-3 0V6.75z" />
                        </svg>
                        <p className="mt-4 text-slate-400 font-medium">Belum ada berita yang dipublikasikan.</p>
                    </div>
                ) : (
                    <BeritaCards beritas={beritas} />
                )}
            </SectionContainer>
        </section>
    );
}