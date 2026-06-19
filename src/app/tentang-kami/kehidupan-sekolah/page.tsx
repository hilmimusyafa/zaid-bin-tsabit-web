import type { Metadata } from "next";
import type { ReactNode } from "react";
import SubNavbar from "../../../components/subnavbar/subnavbar";

export const metadata: Metadata = {
    title: "Kehidupan Sekolah | TK & Kober Zaid Bin Tsabit Bandung",
    description:
        "Kegiatan belajar, program sekolah, jadwal, outing class, parenting, dan ekstrakurikuler di KOBER & TK IT Zaid Bin Tsabit Bandung.",
};

const dailyFlow = [
    {
        title: "Kegiatan Awal",
        description:
            "Penyambutan, doa, lagu nasional, circle time, cerita, dan diskusi ringan untuk menyiapkan anak belajar.",
    },
    {
        title: "Kegiatan Inti",
        description:
            "Kegiatan tematik, sentra, bermain peran, eksperimen, eksplorasi, seni, motorik, dan proyek sederhana.",
    },
    {
        title: "Istirahat",
        description:
            "Makan bersama, bermain, serta pembiasaan adab makan dan hidup bersih.",
    },
    {
        title: "Kegiatan Penutup",
        description:
            "Refleksi sederhana, apresiasi, evaluasi ringan, dan doa pulang.",
    },
];

const schoolActivities = [
    "MPLS dan tes psikologi siswa baru",
    "Upacara dan karnaval perjuangan",
    "Lomba HUT Republik Indonesia",
    "Tarhib dan pesantren Ramadan",
    "Sebar takjil dan buka bersama",
    "Mother Day dan Father Day",
    "Manasik haji",
    "Berenang dan outbound",
    "Guest teacher dari orang tua",
    "Outing class dan cooking class",
    "Pekan sains",
    "Family gathering dan parenting",
    "Student Led Conference dan pembagian LPA",
    "Imtihan atau uji publik dan pentas seni",
];

const schedules = [
    {
        level: "KOBER",
        regular: "3 hari per minggu, pukul 08.00-11.00",
        friday: "Jika terjadwal Jumat: 07.30-10.30",
    },
    {
        level: "TK A",
        regular: "Senin-Kamis, pukul 08.00-12.30",
        friday: "Jumat, pukul 07.30-10.15",
    },
    {
        level: "TK B",
        regular: "Senin-Kamis, pukul 08.00-13.00",
        friday: "Jumat, pukul 07.30-10.30",
    },
];

const extracurriculars = [
    {
        title: "Angklung",
        schedule: "Senin, 08.00-09.00",
        description:
            "Mengenalkan musik dan budaya Sunda serta melatih konsentrasi dan kerja sama kelompok.",
    },
    {
        title: "Drumband",
        schedule: "Senin, 12.30-13.30",
        description:
            "Mengembangkan koordinasi, disiplin, keberanian, ritme, dan kekompakan.",
    },
    {
        title: "Futsal",
        schedule: "Kamis, 15.00-17.00",
        description:
            "Melatih kebugaran, motorik kasar, sportivitas, dan kerja sama tim.",
    },
    {
        title: "Tari Tradisional",
        schedule: "Jumat, 10.30-11.30",
        description:
            "Mengembangkan ekspresi, kelenturan, kepercayaan diri, dan kecintaan pada budaya lokal.",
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

export default function KehidupanSekolahPage() {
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
                id="kehidupan-sekolah"
                className="bg-[var(--background)] pb-24 pt-14 md:pb-32 md:pt-16"
            >
                <h2 className="text-2xl font-bold text-[var(--foreground)] md:text-3xl">
                    Kehidupan Sekolah
                </h2>
                <p className="mt-6 max-w-4xl text-justify text-sm leading-7 text-slate-700 md:text-[15px]">
                    Kehidupan sekolah dirancang sebagai pengalaman belajar yang
                    aktif, menyenangkan, dan bermakna. Anak belajar melalui
                    pendekatan bermain, tematik integratif, pembelajaran sentra,
                    proyek sederhana, kegiatan budaya, serta pengalaman langsung
                    di dalam dan di luar kelas. Pembelajaran dilaksanakan secara
                    berkesadaran, bermakna, dan menggembirakan sesuai tahap
                    tumbuh kembang anak.
                </p>

                <div className="mt-14">
                    <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                        Alur Kegiatan Harian
                    </h3>
                    <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                        {dailyFlow.map((item, index) => (
                            <article
                                key={item.title}
                                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                            >
                                <span className="text-sm font-bold text-[var(--accent)]">
                                    0{index + 1}
                                </span>
                                <h4 className="mt-3 font-bold text-[var(--foreground)]">
                                    {item.title}
                                </h4>
                                <p className="mt-3 text-sm leading-6 text-slate-600">
                                    {item.description}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>

                <div className="mt-16 grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
                    <div>
                        <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                            Kegiatan Sekolah
                        </h3>
                        <ul className="mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                            {schoolActivities.map((activity) => (
                                <li
                                    key={activity}
                                    className="flex gap-3 text-sm leading-6 text-slate-700"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]"
                                    />
                                    <span>{activity}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="rounded-2xl bg-[var(--foreground)] p-7 text-white md:p-9">
                        <h3 className="text-xl font-bold md:text-2xl">
                            Jadwal Pembelajaran
                        </h3>
                        <div className="mt-6 space-y-5">
                            {schedules.map((schedule) => (
                                <div
                                    key={schedule.level}
                                    className="border-b border-white/15 pb-5 last:border-0 last:pb-0"
                                >
                                    <h4 className="font-bold text-[var(--accent)]">
                                        {schedule.level}
                                    </h4>
                                    <p className="mt-2 text-sm leading-6 text-white/85">
                                        {schedule.regular}
                                    </p>
                                    <p className="text-sm leading-6 text-white/70">
                                        {schedule.friday}
                                    </p>
                                </div>
                            ))}
                        </div>
                        <p className="mt-6 text-xs leading-5 text-white/60">
                            Jadwal dapat menyesuaikan kalender pendidikan dan
                            kebijakan sekolah.
                        </p>
                    </div>
                </div>

                <div className="mt-16">
                    <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                        Ekstrakurikuler
                    </h3>
                    <div className="mt-7 grid gap-5 md:grid-cols-2">
                        {extracurriculars.map((item) => (
                            <article
                                key={item.title}
                                className="rounded-2xl bg-slate-50 p-7"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <h4 className="text-lg font-bold text-[var(--foreground)]">
                                        {item.title}
                                    </h4>
                                    <span className="rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-bold text-[var(--foreground)]">
                                        {item.schedule}
                                    </span>
                                </div>
                                <p className="mt-4 text-sm leading-6 text-slate-600">
                                    {item.description}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>
            </SectionContainer>
        </section>
    );
}
