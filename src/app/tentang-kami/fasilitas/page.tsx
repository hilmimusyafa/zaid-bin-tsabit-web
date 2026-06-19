import type { Metadata } from "next";
import type { ReactNode } from "react";
import SubNavbar from "../../../components/subnavbar/subnavbar";

export const metadata: Metadata = {
    title: "Fasilitas | TK & Kober Zaid Bin Tsabit Bandung",
    description:
        "Fasilitas belajar, bermain, ibadah, seni, motorik, dan sentra pembelajaran di KOBER & TK IT Zaid Bin Tsabit Bandung.",
};

const facilities = [
    {
        title: "Ruang Belajar Ramah Anak",
        description:
            "Ruang belajar yang aman dan nyaman untuk mendukung kegiatan tematik, interaksi sosial, dan pembiasaan sehari-hari.",
    },
    {
        title: "Sentra Agama",
        description:
            "Mendukung penguatan nilai Islam, doa, hafalan, akhlak, dan pembiasaan ibadah.",
    },
    {
        title: "Sentra Persiapan",
        description:
            "Digunakan untuk stimulasi literasi baca-tulis, numerasi, dan pengenalan teknologi sederhana.",
    },
    {
        title: "Sentra Bahan Alam & Sains",
        description:
            "Tempat anak mengeksplorasi bahan alam, melakukan percobaan sederhana, dan mengembangkan rasa ingin tahu.",
    },
    {
        title: "Sentra Seni & Motorik",
        description:
            "Mendukung kegiatan menggambar, menari, musik, serta pengembangan motorik halus dan kasar.",
    },
    {
        title: "Sentra Bermain Peran",
        description:
            "Melatih kemampuan bahasa, sosial-emosional, empati, imajinasi, dan kerja sama anak.",
    },
    {
        title: "Sentra Balok",
        description:
            "Melatih kreativitas, kemampuan konstruksi, koordinasi, serta pemecahan masalah sederhana.",
    },
    {
        title: "Area Bermain",
        description:
            "Mendukung aktivitas fisik, keberanian, interaksi sosial, dan eksplorasi melalui bermain bebas terarah.",
    },
    {
        title: "Media Bermain Edukatif",
        description:
            "Beragam alat dan media belajar yang sesuai dengan tahap perkembangan anak.",
    },
    {
        title: "Fasilitas Sanitasi",
        description:
            "Mendukung pembiasaan hidup bersih dan sehat dalam lingkungan sekolah yang terawat.",
    },
    {
        title: "Guru dan Pendamping",
        description:
            "Anak memperoleh pendampingan sesuai kebutuhan dan tahap perkembangannya selama kegiatan belajar.",
    },
    {
        title: "Lingkungan Islami",
        description:
            "Suasana sekolah yang aman, nyaman, dan mendukung pembentukan karakter serta kebiasaan Islami.",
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

export default function FasilitasPage() {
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
                id="fasilitas"
                className="bg-[var(--background)] pb-24 pt-14 md:pb-32 md:pt-16"
            >
                <h2 className="text-2xl font-bold text-[var(--foreground)] md:text-3xl">
                    Fasilitas
                </h2>
                <p className="mt-6 max-w-4xl text-justify text-sm leading-7 text-slate-700 md:text-[15px]">
                    Fasilitas KOBER & TK IT Zaid Bin Tsabit dirancang untuk
                    menciptakan lingkungan belajar yang aman, nyaman, Islami,
                    dan ramah anak. Setiap area mendukung kegiatan bermain,
                    eksplorasi, pembiasaan ibadah, pengembangan kreativitas,
                    serta stimulasi tumbuh kembang anak secara menyeluruh.
                </p>

                <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {facilities.map((facility, index) => (
                        <article
                            key={facility.title}
                            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                        >
                            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)] text-sm font-bold text-[var(--foreground)]">
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            <h3 className="mt-5 text-lg font-bold text-[var(--foreground)]">
                                {facility.title}
                            </h3>
                            <p className="mt-3 text-sm leading-6 text-slate-600">
                                {facility.description}
                            </p>
                        </article>
                    ))}
                </div>
            </SectionContainer>
        </section>
    );
}
