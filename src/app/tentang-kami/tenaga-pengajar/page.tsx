import type { Metadata } from "next";
import type { ReactNode } from "react";
import SubNavbar from "../../../components/subnavbar/subnavbar";

export const metadata: Metadata = {
    title: "Tenaga Pengajar | TK & Kober Zaid Bin Tsabit Bandung",
    description:
        "Tenaga pendidik dan pendamping KOBER & TK IT Zaid Bin Tsabit yang mendukung pembelajaran Islami dan tumbuh kembang anak.",
};

const educatorRoles = [
    {
        title: "Pendamping Tumbuh Kembang",
        description:
            "Guru mendampingi kebutuhan perkembangan bahasa, sosial-emosional, motorik, kognitif, spiritual, dan kemandirian anak.",
    },
    {
        title: "Teladan Nilai Islami",
        description:
            "Pembiasaan doa, adab, akhlak, ibadah, tahsin, dan tahfizh diperkenalkan melalui keteladanan dalam kegiatan sehari-hari.",
    },
    {
        title: "Perancang Pembelajaran",
        description:
            "Guru menyiapkan kegiatan bermain, sentra, proyek, seni, sains, dan eksplorasi yang sesuai dengan tahap perkembangan anak.",
    },
    {
        title: "Mitra Orang Tua",
        description:
            "Sekolah dan keluarga berkolaborasi melalui komunikasi perkembangan anak, parenting, family gathering, dan kegiatan bersama.",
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

export default function TenagaPengajarPage() {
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
                id="tenaga-pengajar"
                className="bg-[var(--background)] pb-24 pt-14 md:pb-32 md:pt-16"
            >
                <h2 className="text-2xl font-bold text-[var(--foreground)] md:text-3xl">
                    Tenaga Pengajar
                </h2>
                <p className="mt-6 max-w-4xl text-justify text-sm leading-7 text-slate-700 md:text-[15px]">
                    Tenaga pendidik dan pendamping KOBER & TK IT Zaid Bin
                    Tsabit berkomitmen menghadirkan ruang tumbuh yang aman,
                    hangat, Islami, dan bermakna. Setiap anak didampingi sesuai
                    kebutuhan perkembangannya melalui pembelajaran yang
                    berpusat pada anak, berbasis bermain, dan menguatkan
                    karakter Qur&apos;ani.
                </p>

                <div className="mt-10 grid gap-5 md:grid-cols-2">
                    {educatorRoles.map((role) => (
                        <article
                            key={role.title}
                            className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
                        >
                            <h3 className="text-lg font-bold text-[var(--foreground)]">
                                {role.title}
                            </h3>
                            <p className="mt-3 text-sm leading-6 text-slate-600">
                                {role.description}
                            </p>
                        </article>
                    ))}
                </div>

                <div className="mt-16 rounded-2xl bg-[var(--foreground)] p-8 text-white md:p-10">
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                        Apresiasi Pendidik
                    </p>
                    <h3 className="mt-4 text-xl font-bold md:text-2xl">
                        Bertumbuh bersama kualitas pendidikan
                    </h3>
                    <p className="mt-4 max-w-3xl text-sm leading-7 text-white/80 md:text-[15px]">
                        Komitmen pengembangan mutu sekolah turut mendapat
                        apresiasi melalui penghargaan Guru Berprestasi tingkat
                        Kabupaten Bandung pada 2019 dan Kepala Sekolah
                        Berprestasi tingkat Kabupaten Bandung pada 2020.
                    </p>
                </div>
            </SectionContainer>
        </section>
    );
}
