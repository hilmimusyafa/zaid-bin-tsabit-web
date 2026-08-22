import type { Metadata } from "next";
import Image from "next/image";
import SubNavbar from "../../../components/subnavbar/subnavbar";
import { PageHero, PageSection } from "../../../components/layout/page-layout";
import { SectionTitle } from "../../../components/section-title/section-title";

export const metadata: Metadata = {
    title: "Success Story | KOBER & TK IT Zaid bin Tsabit",
    description:
        "Kisah dan prestasi alumni TK IT Zaid bin Tsabit.",
};

interface SuccessStory {
    name: string;
    image: string;
    introduction: string;
    achievements: string[];
}

function SuccessStoryCard({ story }: Readonly<{ story: SuccessStory }>) {
    return (
        <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.08)] sm:flex-row sm:items-start sm:p-8 lg:p-10 gap-6 md:gap-8 lg:gap-10">
            <div className="relative h-80 w-full shrink-0 overflow-hidden rounded-xl bg-[var(--foreground)]/10 sm:h-80 sm:w-64 lg:h-[360px] lg:w-72">
                <Image
                    src={story.image}
                    alt={story.name}
                    fill
                    sizes="(min-width: 1024px) 288px, (min-width: 640px) 256px, 100vw"
                    className="object-cover object-top transition-transform duration-300 hover:scale-105"
                />
            </div>

            <div className="flex-1">
                <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                    {story.name}
                </h3>
                <p className="mt-3 text-justify text-sm leading-7 text-slate-700 md:text-[15px]">
                    {story.introduction}
                </p>
                {story.achievements.length > 0 && (
                    <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-7 text-slate-700 md:text-[15px]">
                        {story.achievements.map((achievement) => (
                            <li key={achievement}>{achievement}</li>
                        ))}
                    </ol>
                )}
            </div>
        </article>
    );
}

const stories: SuccessStory[] = [
    {
        name: "Syakira Athiyyah Tsani",
        image: "/modules/success/syakira.webp",
        introduction:
            "Syakira Athiyyah Tsani merupakan alumni TK IT Zaid bin Tsabit yang memiliki segudang prestasi, diantaranya:",
        achievements: [
            "Hafalan Juz 30",
            "Medali Emas International Kangaroo Mathematics Contest 2023 Level Pre-Ecolier",
            "Medali Emas Mata Pelajaran Matematika tingkat SD oleh Indonesian Youth Competition 1, Mei 2025",
            "Medali Emas Mata Pelajaran Matematika tingkat SD pada Kompetisi Nasional Lomba Siswa Indonesia 2025 oleh LKP ASTIKOM dan Deehati Global Loop, Mei 2025",
            "Medali Emas Mata Pelajaran Bahasa Inggris tingkat SD pada Kompetisi Nasional Lomba Siswa Indonesia 2025 oleh LKP ASTIKOM dan Deehati Global Loop, Mei 2025",
            "Medali Perunggu Babak Final (Level 1- Kelas 3) Olimpiade Kurikulum Merdeka Nasional Season 2 Tingkat Nasional 2023/2024 oleh AIS Institute The Smart Competition",
            "Bronze Award Matematika (Kelas 4) pada Babak Grand Final Junior Achievers Festival Tingkat Nasional 2025 oleh Chaanaky Ekadanta Academy",
            "Gold Medal, Matematika Indonesia National Student Festival 2024 oleh Edu Brain Indonesia",
            "Medali Perunggu, Math SD Tingkat Provinsi Jabar, Jenius Science Olympiad 2026",
        ],
    },
    {
        name: "Raden Nafeesa Putri Anggara",
        image: "/modules/success/nafeesa.webp",
        introduction:
            "Raden Nafeesa Putri Anggara merupakan alumni TK IT Zaid bin Tsabit yang telah meraih prestasi sebagai berikut:",
        achievements: [
            "Lomba ASBD Tingkat Nasional Juara 1",
            "Lomba Dacil Juara 1, 2, dan 3 Tingkat SD Al Azhar",
            "Lomba Menyanyi Juara 3 Tingkat SD Al Azhar",
            "Lomba Mewarnai Juara 1 Tingkat SD Al Azhar",
            "Lomba IKSC (mendapat medali Bronze)",
        ],
    },
    {
        name: "Naura Azalia Zalfa",
        image: "/modules/success/naura.webp",
        introduction:
            "Naura Azalia Zalfa merupakan alumni TK IT Zaid bin Tsabit yang sekarang duduk di Kelas 6 SD Sekolah Tahfidz Plus Khoiru Ummah, saat ini Naura sudah menyelesaikan hafalan Al Qur’an sebanyak 6 Juz.",
        achievements: [],
    },
    {
        name: "Bintang Afsheen Alysya",
        image: "/modules/success/alysya.webp",
        introduction:
            "Bintang Afsheen Alysya merupakan alumni TK IT Zaid bin Tsabit yang kini bersekolah di Ar Rafi dan memiliki prestasi sebagai berikut:",
        achievements: [
            "Juara 1 Taekwondo lomba O2SN tingkat kec Kiaracondong, kategori putri Kyorugi",
            "Hafalan Juz 30",
            "Juara 1, Lomba Biantara Putri Festival Tunas Bahasa Ibu Kec Kiaracondong tahun 2025",
            "Juara 2 Lomba menulis cerita pengalaman pribadi jenjang SD/MI pada program gerakan sekolah menulis buku nasional",
            "Juara 2, Lomba Biantara Putri Festival Tunas Bahasa Ibu Kec Kiaracondong tahun 2026",
            "Lolos ke tahap city round, kompetisi Discovery of Champions",
        ],
    },
    {
        name: "Madiha Hanun Gandara",
        image: "/modules/success/hanun.webp",
        introduction:
            "Madiha Hanun Gandara adalah alumni TK IT Zaid bin Tsabit yang berprestasi, pencapaiannya diantaranya:",
        achievements: [
            "Hafalan Juz 30",
            "Juara 3 menulis cerita FLS3N tingkat Kecamatan Kiaracondong",
        ],
    },
];

export default function SuccessStoryPage() {
    return (
        <section className="w-full overflow-hidden bg-[var(--background)] font-sans">
            <PageHero title="Tentang Kami" image="/modules/raw/zaid.webp" />

            <SubNavbar section="tentang-kami" ariaLabel="Navigasi Tentang Kami" />

            <PageSection
                id="success-story"
                className="bg-white"
                spacing="editorial"
            >
                <SectionTitle>Success Story</SectionTitle>

                <div className="mt-10 space-y-8">
                    {stories.map((story) => (
                        <SuccessStoryCard key={story.name} story={story} />
                    ))}
                </div>
            </PageSection>
        </section>
    );
}
