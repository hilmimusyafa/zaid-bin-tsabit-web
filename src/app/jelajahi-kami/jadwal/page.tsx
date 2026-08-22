import type { Metadata } from "next";
import SubNavbar from "../../../components/subnavbar/subnavbar";
import { PageHero, PageSection } from "../../../components/layout/page-layout";
import { SectionTitle } from "../../../components/section-title/section-title";
import ScheduleCard from "../../../components/cards/schedule-card";

export const metadata: Metadata = {
    title: "Jadwal | KOBER & TK IT Zaid bin Tsabit",
    description: "Jadwal pembelajaran KOBER, TK A, dan TK B Zaid bin Tsabit.",
};

const schedules: {
    level: string;
    note?: string;
    times: [string, string][];
}[] = [
    {
        level: "KOBER",
        note: "3x seminggu, antara Senin Rabu Jumat atau Selasa Rabu Kamis",
        times: [
            ["Senin - Kamis", "08.00 - 11.00"],
            ["Jumat", "07.30 - 10.30"],
        ],
    },
    {
        level: "TK A",
        times: [
            ["Senin - Kamis", "08.00 - 12.30"],
            ["Jumat", "07.30 - 10.15"],
        ],
    },
    {
        level: "TK B",
        times: [
            ["Senin - Kamis", "08.00 - 13.00"],
            ["Jumat", "07.30 - 10.30"],
        ],
    },
];

export default function JadwalPage() {
    return (
        <section className="w-full overflow-hidden bg-[var(--background)] font-sans">
            <PageHero title="Jelajahi Kami" image="/modules/raw/angklung.webp" />

            <SubNavbar
                section="jelajahi-kami"
                ariaLabel="Navigasi Jelajahi Kami"
            />

            <PageSection
                id="jadwal"
                className="bg-white"
                spacing="editorial"
            >
                <SectionTitle>Jadwal</SectionTitle>

                <div className="mt-10 rounded-2xl border-l-8 border-[var(--accent)] bg-slate-50 p-7 shadow-sm md:p-10">
                    <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                        Jadwal Pembelajaran
                    </h3>
                    <ul className="mt-6 list-disc space-y-3 pl-5 text-sm leading-7 text-slate-700 md:text-[15px]">
                        <li>Kegiatan belajar dilaksanakan Senin sampai Jumat.</li>
                        <li>
                            Total waktu belajar mengacu pada KSP, yaitu 1.500
                            menit per minggu.
                        </li>
                        <li>
                            Kegiatan harian terdiri atas kegiatan awal, kegiatan
                            inti, dan kegiatan penutup.
                        </li>
                    </ul>
                </div>

                <div className="mt-10 grid gap-5 lg:grid-cols-3">
                    {schedules.map((schedule) => (
                        <ScheduleCard
                            key={schedule.level}
                            title={schedule.level}
                            note={schedule.note}
                            slots={schedule.times}
                        />
                    ))}
                </div>
            </PageSection>
        </section>
    );
}
