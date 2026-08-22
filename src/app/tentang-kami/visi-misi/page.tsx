import type { Metadata } from "next";
import Image from "next/image";
import SubNavbar from "../../../components/subnavbar/subnavbar";
import { PageHero, PageSection } from "../../../components/layout/page-layout";
import { SectionTitle } from "../../../components/section-title/section-title";
import FeatureGrid from "../../../components/cards/feature-grid";
import GradientBanner from "../../../components/layout/gradient-banner";

export const metadata: Metadata = {
    title: "Visi, Misi & Core Values | KOBER & TK IT Zaid bin Tsabit",
    description:
        "Visi, misi, core values, dan tagline KOBER & TK IT Zaid bin Tsabit.",
};

const missions = [
    "Membentuk generasi Qur’ani yang mampu menghafal dan mengamalkan Al-Qur’an, serta memiliki perilaku dan akhlak mulia sejak dini melalui pembelajaran yang penuh kesadaran spiritual.",
    "Menciptakan lingkungan sekolah yang aman, nyaman, bersih, dan sehat sesuai nilai-nilai Islam, serta mendukung perkembangan fisik-motorik dan kesehatan anak.",
    "Membentuk pribadi anak yang cerdas, kreatif, dan tangguh.",
    "Membentuk generasi berkarakter dan berakhlakul karimah yang tangguh menghadapi tantangan.",
];

const coreValues = [
    {
        title: "Qur’ani",
        description:
            "Anak dibiasakan mencintai Al-Qur’an melalui hafalan, doa, hadits, akhlak, dan pembiasaan ibadah.",
        image: "/modules/raw/learning.webp",
    },
    {
        title: "Berakhlakul Karimah",
        description:
            "Anak dibimbing untuk sopan, santun, peduli, menghormati orang lain, dan berperilaku baik.",
        image: "/modules/raw/islamic.webp",
    },
    {
        title: "Sehat Jasmani dan Rohani",
        description:
            "Anak tumbuh melalui kegiatan fisik, pembiasaan hidup bersih, lingkungan aman, dan penguatan spiritual.",
        image: "/modules/raw/healthy.webp",
    },
    {
        title: "Kreatif",
        description:
            "Anak diberi ruang bereksplorasi melalui seni, proyek, bermain peran, sains, dan kegiatan budaya.",
        image: "/modules/raw/read.webp",
    },
    {
        title: "Mandiri",
        description:
            "Anak dilatih bertanggung jawab, percaya diri, dan mampu melakukan kegiatan sesuai tahap perkembangannya.",
        image: "/modules/raw/reading.webp",
    },
    {
        title: "Tangguh",
        description:
            "Anak dibimbing untuk berani mencoba, menyelesaikan tugas sederhana, dan bekerja sama dalam kelompok.",
        image: "/modules/raw/goal.webp",
    },
    {
        title: "Cinta Budaya Lokal",
        description:
            "Anak mengenal budaya Sunda melalui permainan tradisional, angklung, tari, makanan khas, dan kegiatan kontekstual.",
        image: "/modules/raw/angklung.webp",
    },
    {
        title: "Kolaboratif",
        description:
            "Sekolah membangun kemitraan dengan orang tua dan masyarakat melalui parenting, family gathering, dan kegiatan bersama.",
        image: "/modules/raw/class.webp",
    },
];

export default function VisiMisiPage() {
    return (
        <section className="w-full overflow-hidden bg-[var(--background)] font-sans">
            <PageHero title="Tentang Kami" image="/modules/raw/zaid.webp" />

            <SubNavbar section="tentang-kami" ariaLabel="Navigasi Tentang Kami" />

            <PageSection
                id="visi-misi"
                className="bg-[var(--background)]"
                spacing="editorial"
            >
                <SectionTitle>Visi, Misi, Core Values</SectionTitle>

                <div className="mt-10 grid overflow-hidden rounded-2xl shadow-[0_18px_50px_rgba(2,25,58,0.16)] lg:grid-cols-[0.92fr_1.08fr]">
                    <article className="flex flex-col justify-center bg-[var(--foreground)] p-8 text-white md:p-12 lg:min-h-[390px]">
                        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                            Visi
                        </p>
                        <p className="mt-5 text-xl font-semibold leading-9 md:text-2xl">
                            Membentuk Generasi Qur’ani yang Sehat Jasmani dan
                            Rohani, Kreatif, Mandiri, Tangguh, Berkarakter, dan
                            Berakhlakul Karimah.
                        </p>
                    </article>

                    <div className="relative min-h-[300px] bg-slate-200 lg:min-h-[390px]">
                        <Image
                            src="/modules/raw/activity.webp"
                            alt="Pembiasaan nilai Islami"
                            fill
                            sizes="(min-width: 1024px) 54vw, 100vw"
                            className="object-cover"
                        />
                    </div>
                </div>
            </PageSection>

            <PageSection className="bg-[var(--foreground)]" spacing="editorial">
                <h3 className="text-xl font-bold text-white md:text-2xl">
                    Misi
                </h3>
                <ol className="mt-7 grid gap-5 md:grid-cols-2">
                    {missions.map((mission, index) => (
                        <li
                            key={mission}
                            className="flex gap-4 rounded-2xl bg-white p-6 text-sm leading-7 text-slate-700 shadow-sm md:p-7 md:text-[15px]"
                        >
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] font-bold text-[var(--foreground)]">
                                {index + 1}
                            </span>
                            <span>{mission}</span>
                        </li>
                    ))}
                </ol>
            </PageSection>

            <PageSection className="bg-white" spacing="editorial">
                <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                    Core Values / Nilai Utama Sekolah
                </h3>
                <FeatureGrid
                    items={coreValues}
                    columns={4}
                    variant="image"
                    className="mt-7"
                />
            </PageSection>

            <GradientBanner
                imageSrc="/modules/raw/curriculum.webp"
                imageAlt="Pembelajaran yang menyenangkan"
                showBottomSpace
            >
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                    Tagline Sekolah
                </p>
                <p className="mt-5 text-xl font-semibold leading-9 md:text-2xl">
                    “Membentuk Generasi Qur’ani, Kreatif, Mandiri, dan Tangguh.”
                </p>
            </GradientBanner>
        </section>
    );
}
