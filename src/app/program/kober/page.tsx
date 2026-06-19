import type { Metadata } from "next";
import type { ReactNode } from "react";
import SubNavbar from "../../../components/subnavbar/subnavbar";

export const metadata: Metadata = {
    title: "Program KOBER | TK & Kober Zaid Bin Tsabit Bandung",
    description:
        "Program Kelompok Bermain KOBER Zaid Bin Tsabit untuk anak usia sekitar 3-4 tahun dengan pembelajaran Islami, bermain, eksplorasi, dan pengembangan kemandirian.",
};

const activities = [
    {
        title: "Pembiasaan Islami",
        description:
            "Berdoa, mengenal adab harian, hafalan pendek, dan pembiasaan akhlak baik.",
    },
    {
        title: "Bermain Sensorimotor",
        description:
            "Kegiatan gerak, bermain bahan alam, meronce, menyusun, serta aktivitas motorik halus dan kasar.",
    },
    {
        title: "Bercerita dan Bernyanyi",
        description:
            "Mengembangkan bahasa, kosakata, keberanian, kemampuan menyimak, dan ekspresi anak.",
    },
    {
        title: "Bermain Peran",
        description:
            "Anak belajar bersosialisasi, berbagi, bergantian, dan mengenal lingkungan sekitar.",
    },
    {
        title: "Seni dan Kreativitas",
        description:
            "Menggambar, mewarnai, menempel, menari, musik sederhana, dan eksplorasi warna.",
    },
    {
        title: "Pengenalan Budaya",
        description:
            "Mengenal permainan tradisional, lagu Sunda, makanan khas, dan nilai silih asah, silih asih, silih asuh.",
    },
    {
        title: "Kegiatan Outdoor",
        description:
            "Bermain bebas terarah untuk melatih motorik, keberanian, rasa ingin tahu, dan interaksi sosial.",
    },
];

const outcomes = [
    "Mulai mengenal Allah SWT melalui doa, adab, dan pembiasaan Islami.",
    "Mampu beradaptasi dengan lingkungan sekolah.",
    "Mulai mandiri dalam aktivitas sederhana.",
    "Mampu berinteraksi dengan guru dan teman.",
    "Menunjukkan perkembangan motorik kasar dan halus.",
    "Mulai berani berbicara, bernyanyi, bercerita, dan mengekspresikan diri.",
    "Mulai mengenal warna, bentuk, angka, huruf, benda sekitar, dan lingkungan.",
];

const dailyFlow = [
    ["Penyambutan", "Anak disambut guru, mengucapkan salam, dan beradaptasi dengan suasana sekolah."],
    ["Kegiatan Awal", "Doa, lagu, circle time, dan cerita pendek."],
    ["Kegiatan Inti", "Bermain area, eksplorasi, seni, motorik, atau proyek sederhana."],
    ["Istirahat", "Makan bersama dan pembiasaan adab makan."],
    ["Penutup", "Refleksi sederhana, apresiasi, dan doa pulang."],
];

const facilities = [
    "Ruang belajar ramah anak",
    "Area bermain dan aktivitas motorik",
    "Media bermain edukatif",
    "Area seni dan motorik",
    "Area bermain peran",
    "Area bahan alam dan sains sederhana",
    "Pendampingan guru sesuai kebutuhan anak",
    "Lingkungan sekolah Islami, aman, dan nyaman",
];

const requirements = [
    "Anak berusia sekitar 3-4 tahun.",
    "Mengisi formulir pendaftaran.",
    "Menyerahkan fotokopi Akta Kelahiran.",
    "Menyerahkan fotokopi Kartu Keluarga.",
    "Menyerahkan fotokopi KTP orang tua atau wali.",
    "Menyerahkan pas foto anak.",
    "Mengikuti observasi awal atau wawancara orang tua.",
    "Melengkapi administrasi sesuai ketentuan sekolah.",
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

export default function KoberPage() {
    return (
        <section className="w-full overflow-hidden bg-[var(--background)] font-sans">
            <div className="relative flex min-h-[230px] items-end bg-neutral-300 px-6 pb-9 md:min-h-[270px] md:px-16 md:pb-11 lg:px-24 xl:px-36">
                <div className="absolute inset-0 bg-gradient-to-b from-neutral-200 via-neutral-400 to-black/85" />
                <div className="relative z-10 mx-auto w-full">
                    <h1 className="text-3xl font-bold text-white md:text-4xl">
                        Program Kami
                    </h1>
                </div>
            </div>

            <SubNavbar section="program" ariaLabel="Navigasi Program" />

            <SectionContainer
                id="kober"
                className="bg-[var(--background)] pb-24 pt-14 md:pb-32 md:pt-16"
            >
                <h2 className="text-2xl font-bold text-[var(--foreground)] md:text-3xl">
                    Kelompok Bermain (KOBER)
                </h2>

                <div className="mt-8 grid gap-6 text-justify text-sm leading-7 text-slate-700 md:grid-cols-2 md:text-[15px]">
                    <p>
                        Program KOBER Zaid Bin Tsabit merupakan layanan
                        Pendidikan Anak Usia Dini yang dirancang untuk
                        mendampingi anak pada tahap awal perkembangan sebelum
                        memasuki jenjang Taman Kanak-Kanak. Program ini membantu
                        anak mengenal lingkungan sekolah, membangun rasa aman
                        dan nyaman, serta mengembangkan kemandirian, kemampuan
                        sosial, bahasa, dan motorik sesuai tahap
                        perkembangannya.
                    </p>
                    <div className="space-y-5">
                        <p>
                            Nilai-nilai Islam ditanamkan sejak dini melalui
                            kegiatan sederhana yang dekat dengan keseharian
                            anak, seperti doa, adab, dan pembentukan karakter
                            Islami.
                        </p>
                        <p>
                            Pembelajaran dilaksanakan melalui kegiatan bermain
                            yang menyenangkan, eksploratif, dan bermakna agar
                            anak aktif mengembangkan rasa ingin tahu,
                            kreativitas, serta kepercayaan diri dalam suasana
                            belajar yang hangat dan ramah anak.
                        </p>
                    </div>
                </div>

                <div className="mt-16">
                    <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                        Aktivitas KOBER
                    </h3>
                    <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {activities.map((activity) => (
                            <article
                                key={activity.title}
                                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                            >
                                <h4 className="font-bold text-[var(--foreground)]">
                                    {activity.title}
                                </h4>
                                <p className="mt-3 text-sm leading-6 text-slate-600">
                                    {activity.description}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>

                <div className="mt-16 grid gap-8 lg:grid-cols-2">
                    <article className="rounded-2xl bg-[var(--foreground)] p-7 text-white md:p-9">
                        <h3 className="text-xl font-bold md:text-2xl">
                            Capaian yang Diharapkan
                        </h3>
                        <ul className="mt-6 space-y-3">
                            {outcomes.map((outcome) => (
                                <li
                                    key={outcome}
                                    className="flex gap-3 text-sm leading-6 text-white/85"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]"
                                    />
                                    <span>{outcome}</span>
                                </li>
                            ))}
                        </ul>
                    </article>

                    <article className="rounded-2xl bg-slate-50 p-7 md:p-9">
                        <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                            Jadwal Umum
                        </h3>
                        <p className="mt-5 text-sm leading-7 text-slate-700">
                            Kegiatan KOBER berlangsung tiga hari sekolah dalam
                            seminggu dan menyesuaikan kalender pendidikan serta
                            kebutuhan perkembangan anak.
                        </p>
                        <div className="mt-6 grid gap-4 sm:grid-cols-2">
                            <div className="rounded-xl bg-white p-5">
                                <p className="font-bold text-[var(--foreground)]">
                                    Senin-Kamis
                                </p>
                                <p className="mt-2 text-sm text-slate-600">
                                    08.00-11.00
                                </p>
                            </div>
                            <div className="rounded-xl bg-white p-5">
                                <p className="font-bold text-[var(--foreground)]">
                                    Jumat
                                </p>
                                <p className="mt-2 text-sm text-slate-600">
                                    07.30-10.30
                                </p>
                            </div>
                        </div>
                    </article>
                </div>

                <div className="mt-16">
                    <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                        Contoh Alur Kegiatan Harian
                    </h3>
                    <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200">
                        {dailyFlow.map(([title, description], index) => (
                            <div
                                key={title}
                                className="grid gap-2 border-b border-slate-200 bg-white p-5 last:border-0 md:grid-cols-[180px_1fr]"
                            >
                                <p className="font-bold text-[var(--foreground)]">
                                    {index + 1}. {title}
                                </p>
                                <p className="text-sm leading-6 text-slate-600">
                                    {description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-16 grid gap-10 lg:grid-cols-2">
                    <div>
                        <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                            Fasilitas KOBER
                        </h3>
                        <ul className="mt-7 space-y-3">
                            {facilities.map((facility) => (
                                <li
                                    key={facility}
                                    className="flex gap-3 text-sm leading-6 text-slate-700"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]"
                                    />
                                    <span>{facility}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                            Syarat Pendaftaran
                        </h3>
                        <ul className="mt-7 space-y-3">
                            {requirements.map((requirement) => (
                                <li
                                    key={requirement}
                                    className="flex gap-3 text-sm leading-6 text-slate-700"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--foreground)]"
                                    />
                                    <span>{requirement}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-6 text-xs leading-5 text-slate-500">
                            Persyaratan dapat berubah mengikuti kebijakan resmi
                            sekolah pada periode pendaftaran berjalan.
                        </p>
                    </div>
                </div>
            </SectionContainer>
        </section>
    );
}
