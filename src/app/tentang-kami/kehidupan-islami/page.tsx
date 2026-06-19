import type { Metadata } from "next";
import type { ReactNode } from "react";
import SubNavbar from "../../../components/subnavbar/subnavbar";

export const metadata: Metadata = {
    title: "Kehidupan Islami | TK & Kober Zaid Bin Tsabit Bandung",
    description:
        "Pembiasaan ibadah, adab, tahsin, tahfizh, doa, dan pendidikan karakter Islami di KOBER & TK IT Zaid Bin Tsabit Bandung.",
};

const islamicHabits = [
    {
        title: "One Day One Ayat",
        description:
            "Pembiasaan hafalan Al-Qur'an secara bertahap untuk menumbuhkan kecintaan anak kepada Al-Qur'an.",
    },
    {
        title: "Tahsin & Tahfizh",
        description:
            "Penguatan bacaan dan hafalan Al-Qur'an yang dilaksanakan sesuai tahap perkembangan anak.",
    },
    {
        title: "Doa dan Hadits Harian",
        description:
            "Anak mengenal serta membiasakan doa, hadits, dan adab yang dekat dengan aktivitas sehari-hari.",
    },
    {
        title: "Pembiasaan Ibadah",
        description:
            "Anak diperkenalkan pada wudu, salat wajib, salat Dhuha, dan kegiatan ibadah lain melalui pendampingan yang menyenangkan.",
    },
    {
        title: "Akidah, Akhlak, dan Fiqih",
        description:
            "Nilai agama dan budi pekerti diintegrasikan dalam kegiatan bermain, bercerita, berdiskusi, dan pembiasaan.",
    },
    {
        title: "Adab dan Karakter",
        description:
            "Anak dibimbing untuk bersikap sopan, santun, peduli, bertanggung jawab, menghormati orang lain, dan bekerja sama.",
    },
];

const outcomes = [
    "Mengenal Allah SWT melalui doa, adab, dan pembiasaan Islami.",
    "Mencintai Al-Qur'an melalui hafalan surat pendek, ayat pilihan, dan kegiatan tahfizh.",
    "Terbiasa berdoa dan berperilaku sopan dalam aktivitas sehari-hari.",
    "Mengenal nilai agama, akhlak, dan budi pekerti melalui pengalaman yang dekat dengan kehidupan anak.",
    "Tumbuh menjadi pribadi yang peduli, percaya diri, mandiri, dan berakhlakul karimah.",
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

export default function KehidupanIslamiPage() {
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
                id="kehidupan-islami"
                className="bg-[var(--background)] pb-24 pt-14 md:pb-32 md:pt-16"
            >
                <h2 className="text-2xl font-bold text-[var(--foreground)] md:text-3xl">
                    Kehidupan Islami
                </h2>
                <p className="mt-6 max-w-4xl text-justify text-sm leading-7 text-slate-700 md:text-[15px]">
                    Nilai-nilai Islam hadir dalam seluruh pengalaman belajar
                    anak di KOBER & TK IT Zaid Bin Tsabit. Pembiasaan dilakukan
                    secara bertahap, hangat, dan dekat dengan keseharian agar
                    anak tidak hanya mengenal ajaran Islam, tetapi juga belajar
                    mengamalkannya melalui ibadah, adab, kepedulian, dan akhlak
                    yang baik.
                </p>

                <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {islamicHabits.map((habit) => (
                        <article
                            key={habit.title}
                            className="rounded-2xl bg-[var(--foreground)] p-7 text-white"
                        >
                            <h3 className="text-lg font-bold text-[var(--accent)]">
                                {habit.title}
                            </h3>
                            <p className="mt-3 text-sm leading-6 text-white/80">
                                {habit.description}
                            </p>
                        </article>
                    ))}
                </div>

                <div className="mt-16 rounded-2xl bg-slate-50 p-7 md:p-10">
                    <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                        Capaian Pembiasaan Islami
                    </h3>
                    <ul className="mt-7 grid gap-4 md:grid-cols-2">
                        {outcomes.map((outcome) => (
                            <li
                                key={outcome}
                                className="flex gap-3 text-sm leading-7 text-slate-700 md:text-[15px]"
                            >
                                <span
                                    aria-hidden="true"
                                    className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]"
                                />
                                <span>{outcome}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </SectionContainer>
        </section>
    );
}
