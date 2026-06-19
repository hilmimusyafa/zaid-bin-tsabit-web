import type { Metadata } from "next";
import type { ReactNode } from "react";
import SubNavbar from "../../../components/subnavbar/subnavbar";

export const metadata: Metadata = {
    title: "Visi & Misi | TK & Kober Zaid Bin Tsabit Bandung",
    description:
        "Visi, misi, dan nilai utama KOBER & TK IT Zaid Bin Tsabit dalam membentuk generasi Qur'ani, kreatif, mandiri, tangguh, dan berakhlakul karimah.",
};

const missions = [
    "Membentuk generasi Qur'ani yang mampu menghafal dan mengamalkan Al-Qur'an, serta memiliki perilaku dan akhlak mulia sejak dini melalui pembelajaran yang penuh kesadaran spiritual.",
    "Menciptakan lingkungan sekolah yang aman, nyaman, bersih, dan sehat sesuai nilai-nilai Islam, serta mendukung perkembangan fisik-motorik dan kesehatan anak.",
    "Membentuk pribadi anak yang cerdas, kreatif, dan tangguh.",
    "Membentuk generasi berkarakter dan berakhlakul karimah yang tangguh menghadapi tantangan.",
];

const coreValues = [
    {
        title: "Qur'ani",
        description:
            "Anak dibiasakan mencintai Al-Qur'an melalui hafalan, doa, hadits, akhlak, dan pembiasaan ibadah.",
    },
    {
        title: "Berakhlakul Karimah",
        description:
            "Anak dibimbing untuk sopan, santun, peduli, menghormati orang lain, dan berperilaku baik.",
    },
    {
        title: "Sehat Jasmani dan Rohani",
        description:
            "Anak tumbuh melalui kegiatan fisik, pembiasaan hidup bersih, lingkungan aman, dan penguatan spiritual.",
    },
    {
        title: "Kreatif",
        description:
            "Anak diberi ruang bereksplorasi melalui seni, proyek, bermain peran, sains, dan kegiatan budaya.",
    },
    {
        title: "Mandiri",
        description:
            "Anak dilatih bertanggung jawab, percaya diri, dan mampu melakukan kegiatan sesuai tahap perkembangannya.",
    },
    {
        title: "Tangguh",
        description:
            "Anak dibimbing untuk berani mencoba, menyelesaikan tugas sederhana, dan bekerja sama dalam kelompok.",
    },
    {
        title: "Cinta Budaya Lokal",
        description:
            "Anak mengenal budaya Sunda melalui permainan tradisional, angklung, tari, makanan khas, dan kegiatan kontekstual.",
    },
    {
        title: "Kolaboratif",
        description:
            "Sekolah membangun kemitraan dengan orang tua dan masyarakat melalui parenting, family gathering, dan kegiatan bersama.",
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

export default function VisiMisiPage() {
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
                id="visi-misi"
                className="bg-[var(--background)] pb-24 pt-14 md:pb-32 md:pt-16"
            >
                <h2 className="text-2xl font-bold text-[var(--foreground)] md:text-3xl">
                    Visi & Misi
                </h2>

                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <article className="rounded-2xl bg-[var(--foreground)] p-7 text-white md:p-10">
                        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                            Visi
                        </p>
                        <p className="mt-5 text-xl font-semibold leading-9 md:text-2xl">
                            Membentuk Generasi Qur&apos;ani yang Sehat Jasmani
                            dan Rohani, Kreatif, Mandiri, Tangguh, Berkarakter,
                            dan Berakhlakul Karimah.
                        </p>
                    </article>

                    <article className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm md:p-10">
                        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--foreground)]">
                            Tagline Sekolah
                        </p>
                        <p className="mt-5 text-xl font-semibold leading-9 text-slate-800 md:text-2xl">
                            &ldquo;Membentuk Generasi Qur&apos;ani, Kreatif,
                            Mandiri, dan Tangguh.&rdquo;
                        </p>
                    </article>
                </div>

                <div className="mt-16">
                    <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                        Misi
                    </h3>
                    <ol className="mt-7 grid gap-4 md:grid-cols-2">
                        {missions.map((mission, index) => (
                            <li
                                key={mission}
                                className="flex gap-4 rounded-xl border border-slate-200 bg-white p-6 text-sm leading-7 text-slate-700 shadow-sm md:text-[15px]"
                            >
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] font-bold text-[var(--foreground)]">
                                    {index + 1}
                                </span>
                                <span>{mission}</span>
                            </li>
                        ))}
                    </ol>
                </div>

                <div className="mt-16">
                    <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                        Nilai Utama Sekolah
                    </h3>
                    <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {coreValues.map((value) => (
                            <article
                                key={value.title}
                                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                            >
                                <h4 className="font-bold text-[var(--foreground)]">
                                    {value.title}
                                </h4>
                                <p className="mt-3 text-sm leading-6 text-slate-600">
                                    {value.description}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>
            </SectionContainer>
        </section>
    );
}
