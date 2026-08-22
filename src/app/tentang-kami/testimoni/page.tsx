import type { Metadata } from "next";
import Image from "next/image";
import SubNavbar from "../../../components/subnavbar/subnavbar";
import { PageHero, PageSection } from "../../../components/layout/page-layout";
import { SectionTitle } from "../../../components/section-title/section-title";
import { BodyText } from "../../../components/static-default/bodytext";

export const metadata: Metadata = {
    title: "Testimoni | KOBER & TK IT Zaid bin Tsabit",
    description:
        "Testimoni dan kesan Ayah & Bunda wali murid KOBER & TK IT Zaid bin Tsabit.",
};

interface TestimonialItem {
    id: number;
    parentName: string;
    childName: string;
    quote: string;
    avatar?: string;
}

function getInitials(name: string): string {
    return name
        .split(" ")
        .map((part) => part[0])
        .filter(Boolean)
        .slice(0, 2)
        .join("")
        .toUpperCase();
}

function TestimonialBubble({
    testimonial,
    isRight,
    colorClass,
}: Readonly<{
    testimonial: TestimonialItem;
    isRight: boolean;
    colorClass: string;
}>) {
    return (
        <div
            className={`flex items-start gap-3.5 md:gap-5 ${
                isRight ? "flex-row-reverse" : "flex-row"
            }`}
        >
            {/* Profile Avatar */}
            <div className="relative shrink-0">
                <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full font-bold text-sm border-2 border-white shadow-sm md:h-14 md:w-14 md:text-base ${colorClass}`}
                >
                    {testimonial.avatar ? (
                        <div className="relative h-full w-full overflow-hidden rounded-full">
                            <Image
                                src={testimonial.avatar}
                                alt={testimonial.parentName}
                                fill
                                sizes="56px"
                                className="object-cover"
                            />
                        </div>
                    ) : (
                        getInitials(testimonial.parentName)
                    )}
                </div>
            </div>

            {/* Chat Bubble */}
            <div
                className={`relative max-w-[88%] rounded-3xl p-5 shadow-xs transition-all duration-200 hover:shadow-md sm:max-w-[82%] md:max-w-[78%] md:p-7 ${
                    isRight
                        ? "rounded-tr-xs bg-[var(--foreground)] text-white"
                        : "rounded-tl-xs border border-slate-200/80 bg-slate-50/80 text-slate-800"
                }`}
            >
                {/* Bubble Header */}
                <div
                    className={`mb-3 flex flex-wrap items-center justify-between gap-2 border-b pb-3 ${
                        isRight ? "border-white/15" : "border-slate-200/60"
                    }`}
                >
                    <div>
                        <h4
                            className={`font-bold text-base md:text-lg ${
                                isRight ? "text-white" : "text-[var(--foreground)]"
                            }`}
                        >
                            {testimonial.parentName}
                        </h4>
                        <p
                            className={`text-xs font-semibold md:text-sm ${
                                isRight ? "text-[var(--accent)]" : "text-slate-500"
                            }`}
                        >
                            Orang Tua dari {testimonial.childName}
                        </p>
                    </div>
                    <span
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                            isRight
                                ? "bg-white/15 text-white/90"
                                : "bg-slate-200/70 text-slate-700"
                        }`}
                    >
                        Wali Murid
                    </span>
                </div>

                {/* Quote Text */}
                <p
                    className={`text-sm leading-7 md:text-[15px] md:leading-8 ${
                        isRight ? "text-white/95" : "text-slate-700"
                    }`}
                >
                    “{testimonial.quote}”
                </p>
            </div>
        </div>
    );
}

const testimonials: TestimonialItem[] = [
    {
        id: 1,
        parentName: "Annisa F",
        childName: "Khalisa Nasywa",
        quote:
            "MasyaAllah, 2 anak sekolah di Zaid, banyak kegiatan motorik, banyak pengalaman yang luar biasa, hafalan murojaahnya baik, belajar sholat, kebiasaan-kebiasaan baik, dan juga yang penting Guru-gurunya Sabar BGT ngadepin anak-anak.",
        avatar: "/modules/testimoni/annisafauziah.webp",
    },
    {
        id: 2,
        parentName: "Tania Peni Larasati",
        childName: "Hakam Manggala Adhitama & Hammam Pandya Ardhana",
        quote:
            "Menyekolahkan anak di Kober & TK IT Zaid bin Tsabit adalah keputusan terbaik yang kami ambil. Kami sangat bersyukur melihat perkembangan tumbuh kembang anak-anak yang tidak hanya cerdas secara akademik, tapi juga memiliki karakter dan nilai-nilai Islami yang kuat.",
        avatar: "/modules/testimoni/taniapenilarasati.webp",
    },
    {
        id: 3,
        parentName: "Rani Puspi",
        childName: "Qarira, Faqqih, Tsaqif",
        quote:
            "Alhamdulillah 3 anak saya, dari yang pertama sampai adik bungsu, tumbuh di TKIT Zaid bin Tsabit. Kurikulumnya up-to-date pakai sistem sentra, sarpras lengkap, programnya seru & orang tua dilibatkan aktif. Yang paling berkesan: guru & stafnya sabar banget, rasanya seperti keluarga sendiri. Anak-anak jadi betah & tiap pulang selalu cerita pengalaman serunya. Jazakumulloh khoir TKIT Zaid bin Tsabit! #TKITZaidbinTsabit #TestimoniAyahBunda #SekolahKeluarga",
        avatar: "/modules/testimoni/raniapuspi.webp",
    },
    {
        id: 4,
        parentName: "Novita Sari",
        childName: "Muhammad Adnan Syafiq",
        quote:
            "Sekolah yang sangat nyaman, pembelajarannya bagus dan membentuk anak lebih mandiri. Dari segi pembelajaran hafalannya pun bagus karna menerapkan one day one ayat, hal itu membuat anak lebih terbiasa dan cinta Al-Qur'an.",
        avatar: "/modules/testimoni/novitasari.webp",
    },
    {
        id: 5,
        parentName: "Novitasari & Galuh Baskoro",
        childName: "Alana Syakira Baskoro",
        quote:
            "Alhamdulillah kami bisa bertemu TKIT Zaid bin Tsabit dalam proses pencarian sekolah untuk anak pertama kami dan akhirnya memilih untuk menyekolahkannya disini. Kurikulum di Zaid bin Tsabit sangat baik, seimbang antara nilai agama, akademik, dan pembentukan karakter.",
        avatar: "/modules/testimoni/novitasariannisaputri.webp",
    },
    {
        id: 6,
        parentName: "Rossy",
        childName: "Razkha EL Fatih",
        quote:
            "Alhamdulillah anak kami sangat senang sekali bersekolah di TKIT Zaid Bin Tsabit dan telah membuat banyak kemajuan. Terimakasih kepada Ibu Guru atas segala ilmu dan kasih sayangnya yang diberikan kepada anak kami.",
        avatar: "/modules/testimoni/rossyrosmini.webp",
    },
    {
        id: 7,
        parentName: "Kenny Erza",
        childName: "Rayyan Faeyza Alfarizqi",
        quote:
            "Alhamdulillah, saya sangat bersyukur bisa menemukan TK IT Zaid Bin Tsabit sebagai tempat belajar untuk anak saya. Dari awal masuk, saya merasa sekolah ini benar-benar menjadi pilihan terbaik. Yang paling saya sukai, anak saya terlihat lebih senang belajar, lebih percaya diri, dan berkembang dengan baik setiap harinya. Terima kasih untuk TK IT Zaid Bin Tsabit yang sudah menjadi tempat belajar yang hangat dan menyenangkan untuk anak saya.",
        avatar: "/modules/testimoni/kennyerza.webp",
    },
    {
        id: 8,
        parentName: "Fitri Haniffa",
        childName: "Muhammad Raffasya Alhanan",
        quote:
            "TK Zaid Bin Tsabit adalah pilihan terbaik untuk fondasi keimanan dan karakter anak. Para pendidiknya juga memiliki kapabilitas yang bagus dalam mendidik serta sabar mendampingi tumbuh kembang anak.",
        avatar: "/modules/testimoni/fitrihaniffa.webp",
    },
    {
        id: 9,
        parentName: "Farah",
        childName: "Fathan dan Fathiya",
        quote:
            "Alhamdulillah TK ZAID bagi kami adalah partner parenting kami untuk menegakkan aqidah, akhlak dan juga nilai-nilai islam. Target kami bukan anak bisa baca tulis hitung di masa usia 4-6 tahun, tapi menanamkan jadi anak yang soleh dan cinta Al-Qur'an. Tapi ternyata anak kami bisa dapat keduanya berkat program yang bagus dan tenaga pendidik yang sabar dan tekun membersamai anak-anak. Barakallahufiik TK ZAID BIN TSABIT.",
        avatar: "/modules/testimoni/farahabdillah.webp",
    },
    {
        id: 10,
        parentName: "Eka Desyana S",
        childName: "Azkila Nadhifa",
        quote:
            "Awal masuk sekolah ga expect anak bisa banyak hafalan. Ternyata setelah sekolah, anak bisa ngafalin surat-surat pendek, hadits-hadits, sampe bacaan sholat. Padahal baru TK A. Lingkungan juga bagus, tempatnya aman dan menyenangkan.",
        avatar: "/modules/testimoni/ekadesyana.webp",
    },
    {
        id: 11,
        parentName: "Fitrya",
        childName: "Felisha",
        quote:
            "Felisha awalnya anak yang diam dan malu, hanya menjawab dengan bahasa isyarat. Alhamdulillah dengan kesabaran dan pendekatan dari Ibu Guru, Felisha menjadi percaya diri dan berani bersuara. Sekarang anak jadi lebih aktif dan ceria.",
        avatar: "/modules/testimoni/fitryafitrya.webp",
    },
    {
        id: 12,
        parentName: "Zulvia Paradella Rahmani",
        childName: "Almeera Kanzia Farzana",
        quote:
            "Masyaa Allah, setelah menyekolahkan anak kami di TKIT Zaid bin Tsabit hafalan bacaan al quran dan doa sehari-hari semakin banyak. Apalagi selalu ada acara yang dikemas menarik seperti field trip yang menyenangkan bagi anak-anak.",
        avatar: "/modules/testimoni/zulviaparadellarahmani.webp",
    },
    {
        id: 13,
        parentName: "Diyan Ika Suprapti",
        childName: "Nazhifah Shaqeena Humaira Ritonga",
        quote:
            "Kegiatan manasik haji sebagai wadah pembelajaran yang menarik untuk anak saya yang saat ini masih TK A. Setelah sampai rumah dia banyak bercerita bagaimana proses pergi haji katanya.",
        avatar: "/modules/testimoni/diyanikasuprapti.webp",
    },
    {
        id: 14,
        parentName: "Yunita Utari",
        childName: "Aisyah Shakila Azzahra",
        quote:
            "Alhamdulillah anak sekolah di Zaid makin banyak hafalan doa-doanya dan pembiasaan ibadahnya terdorong dengan sangat baik.",
        avatar: "/modules/testimoni/yunitautari.webp",
    },
    {
        id: 15,
        parentName: "Titi Rohayati",
        childName: "Zahra Nisa Aulia",
        quote:
            "Alhamdulillah... Kedua anak kami sekolah di TK IT Zaid bin Tsabit. Kami merasa senang dan puas, serta merasa aman menyekolahkan anak-anak kami di sini. Guru-gurunya ramah, pembiasaan keagamaannya bagus, dan kegiatan sekolahnya bervariasi.",
        avatar: "/modules/testimoni/zioramadhan.webp",
    },
];

const colorPalette = [
    "bg-blue-600 text-white",
    "bg-emerald-600 text-white",
    "bg-amber-600 text-white",
    "bg-indigo-600 text-white",
    "bg-teal-600 text-white",
    "bg-purple-600 text-white",
    "bg-rose-600 text-white",
    "bg-sky-600 text-white",
];

export default function TestimoniPage() {
    return (
        <section className="w-full overflow-hidden bg-[var(--background)] font-sans">
            <PageHero title="Tentang Kami" image="/modules/raw/zaid.webp" />

            <SubNavbar section="tentang-kami" ariaLabel="Navigasi Tentang Kami" />

            <PageSection
                id="testimoni"
                className="bg-white"
                spacing="editorial"
            >
                <SectionTitle>Testimoni</SectionTitle>

                <BodyText className="mt-7">
                    Setiap cerita dan pengalaman belajar di KOBER & TK IT Zaid bin Tsabit merupakan perjalanan berharga bagi anak maupun orang tua. Berikut adalah ungkapan kesan, pengalaman, dan kehangatan dari Ayah & Bunda wali murid yang telah mempercayakan tumbuh kembang putra-putrinya dalam lingkungan pendidikan Islam yang aman, nyaman, berkarakter, dan penuh kasih sayang.
                </BodyText>

                {/* Alternating Chat Stream Container */}
                <div className="mt-10 space-y-7 md:mt-14 md:space-y-10">
                    {testimonials.map((item, index) => (
                        <TestimonialBubble
                            key={item.id}
                            testimonial={item}
                            isRight={index % 2 !== 0}
                            colorClass={colorPalette[index % colorPalette.length]}
                        />
                    ))}
                </div>
            </PageSection>
        </section>
    );
}
