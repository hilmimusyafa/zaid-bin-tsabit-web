import type { Metadata } from "next";
import type { ReactNode } from "react";
import SubNavbar from "../../../components/subnavbar/subnavbar";

export const metadata: Metadata = {
    title: "Testimoni | TK & Kober Zaid Bin Tsabit Bandung",
    description:
        "Pengalaman keluarga dan kemitraan orang tua bersama KOBER & TK IT Zaid Bin Tsabit Bandung.",
};

const partnershipPoints = [
    {
        title: "Komunikasi Perkembangan",
        description:
            "Sekolah dan keluarga membangun komunikasi mengenai proses belajar, pembiasaan, dan perkembangan anak.",
    },
    {
        title: "Parenting & Family Gathering",
        description:
            "Kegiatan bersama membantu menyelaraskan pendampingan anak di sekolah dan di rumah.",
    },
    {
        title: "Keterlibatan Orang Tua",
        description:
            "Orang tua dapat berpartisipasi melalui guest teacher dan beragam kegiatan kolaboratif sekolah.",
    },
];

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

export default function TestimoniPage() {
    return (
        <section className="w-full overflow-hidden bg-[var(--background)] font-sans">
            <div className="relative flex min-h-[230px] items-end bg-neutral-300 px-6 pb-9 md:min-h-[270px] md:px-16 md:pb-11 lg:px-24 xl:px-36">
                <div className="absolute inset-0 bg-gradient-to-b from-neutral-200 via-neutral-400 to-black/85" />
                <div className="relative z-10 mx-auto w-full">
                    <h1 className="text-3xl font-bold text-white md:text-4xl">
                        Tentang Kami
                    </h1>
                </div>
            </div>

            <SubNavbar section="tentang-kami" ariaLabel="Navigasi Tentang Kami" />
            
            <SectionContainer
                id="testimoni"
                className="bg-[var(--background)] pb-24 pt-14 md:pb-32 md:pt-16"
            >
                <h2 className="text-2xl font-bold text-[var(--foreground)] md:text-3xl">
                    Testimoni
                </h2>
                <div className="mt-8 max-w-4xl rounded-2xl bg-[var(--foreground)] p-8 text-white md:p-10">
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                        Suara Keluarga Sekolah
                    </p>
                    <p className="mt-5 text-justify text-sm leading-7 text-white/85 md:text-[15px]">
                        Testimoni orang tua menjadi bagian penting dari
                        perjalanan KOBER & TK IT Zaid Bin Tsabit. Pengalaman,
                        masukan, dan cerita perkembangan anak membantu sekolah
                        terus memperkuat pembelajaran yang aman, menyenangkan,
                        Islami, serta sesuai dengan kebutuhan tumbuh kembang
                        setiap anak.
                    </p>
                </div>

                <div className="mt-12 grid gap-5 md:grid-cols-3">
                    {partnershipPoints.map((point) => (
                        <article
                            key={point.title}
                            className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
                        >
                            <h3 className="text-lg font-bold text-[var(--foreground)]">
                                {point.title}
                            </h3>
                            <p className="mt-3 text-sm leading-6 text-slate-600">
                                {point.description}
                            </p>
                        </article>
                    ))}
                </div>

            </SectionContainer>
        </section>
    );
}
