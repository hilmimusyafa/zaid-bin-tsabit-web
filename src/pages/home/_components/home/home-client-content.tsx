import Link from "../../../../components/link/link";
import { useState } from "react";
import type { ReactNode } from "react";
import {
  Button,
  ButtonLink,
  buttonClasses,
} from "../../../../components/button/button";

const features = [
  {
    title: "Qur'anic & Creative Learning",
    description:
      "Pembelajaran Islam yang terintegrasi dengan tahsin, tahfidz, akhlak, fiqih, PAI, pengembangan karakter, serta pembiasaan dan kreativitas.",
    icon: (
      <img src="/modules/values/1.webp" alt="Logo" className="h-32 w-32 md:h-36 md:w-36" />
    ),
  },
  {
    title: "Professional Teachers & Supportive Facilities",
    description:
      "Didukung tenaga pendidik profesional dan fasilitas lengkap yang nyaman dan aman untuk mendukung tumbuh kembang anak.",
    icon: (
      <img src="/modules/values/2.webp" alt="Logo" className="h-32 w-32 md:h-36 md:w-36" />
    ),
  },
  {
    title: "Character & Talent Development",
    description:
      "Membangun karakter, kreativitas, dan potensi diri anak lewat nilai Islam, kegiatan tematik, dan berbagai pilihan ekstrakurikuler.",
    icon: (
      <img src="/modules/values/3.webp" alt="Logo" className="h-32 w-32 md:h-36 md:w-36" />
    ),
  },
];

const programs = [
  {
    title: "Kelompok Bermain (KOBER)",
    description: "Program untuk anak usia sekitar 3-4 tahun yang mengembangkan kemandirian, sosial, bahasa, dan motorik melalui bermain.",
    image: "/modules/raw/kober.webp",
    link: "/program/kober",
  },
  {
    title: "Taman Kanak-Kanak Islam Terpadu (TKIT)",
    description: "Program Kelompok A dan B untuk anak usia 4-7 tahun dengan pembelajaran Islami, Sentra, Literasi, Numerasi, Sains, dan Seni.",
    image: "/modules/raw/tkit.webp",
    link: "/program/tkit",
  },
];

const tabs = [
  {
    title: "Deskripsi & Sejarah",
    description: "KOBER & TK IT Zaid bin Tsabit merupakan lembaga Pendidikan Anak Usia Dini (PAUD) berbasis Islam terpadu yang berlokasi di Komplek Griya Bandung Asri 2 Blok D3 No. 14, Desa Cipagalo, Kecamatan Bojongsoang, Kabupaten Bandung.",
    href: "/tentang-kami/yayasan",
    image: "/modules/raw/organization.webp"
  },
  {
    title: "Alumni & Sebaran",
    description: "Alumni TK IT Zaid bin Tsabit merupakan bagian dari keluarga besar sekolah yang telah menyelesaikan pendidikan usia dini dengan bekal nilai-nilai Qur’ani, karakter Islami, kemandirian, keterampilan sosial, serta kesiapan belajar untuk melanjutkan ke jenjang pendidikan dasar.",
    href: "/tentang-kami/alumni-sebaran",
    image: "/modules/raw/islamic.webp"
  },
  {
    title: "Kurikulum",
    description: "Kurikulum mengintegrasikan penguatan nilai agama dan budi pekerti, pengembangan jati diri, literasi, numerasi, sains, teknologi, rekayasa, seni, serta pengenalan budaya lokal Sunda dalam pengalaman belajar sehari-hari.",
    href: "/jelajahi-kami/kurikulum",
    image: "/modules/raw/curriculum.webp"
  },
  {
    title: "Guru & Staff",
    description: "Tenaga pendidik dan staf profesional yang berdedikasi, berkompeten, dan berpengalaman dalam mendidik anak usia dini dengan pendekatan Islami dan kreatif.",
    href: "/tentang-kami/tenaga-pengajar",
    image: "/modules/raw/teacher.webp"
  },
  {
    title: "Fasilitas",
    description: "Fasilitas lengkap dan nyaman yang mendukung pembelajaran, kreativitas, dan tumbuh kembang anak secara optimal.",
    href: "/jelajahi-kami/fasilitas",
    image: "/modules/raw/facilities.webp"
  },
  {
    title: "Ekstrakurikuler",
    description: "Ekstrakurikuler yang mendukung hobi, minat, dan bakat untuk perkembangan anak usia dini yang optimal.",
    href: "/jelajahi-kami/ekstrakurikuler",
    image: "/modules/raw/extracurricular.webp"
  }
];

const contacts = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/zaidbintsabit",
    icon: "https://cdn.simpleicons.org/facebook/043677",
    description: "Ikuti kabar dan kegiatan sekolah.",
    label: "Kunjungi Facebook",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/zaidbintsabit/",
    icon: "https://cdn.simpleicons.org/instagram/043677",
    description: "Lihat momen belajar dan aktivitas anak.",
    label: "Kunjungi Instagram",
  },
  {
    name: "WhatsApp",
    url: "https://wa.me/628123456789",
    icon: "https://cdn.simpleicons.org/whatsapp/043677",
    description: "Hubungi kami untuk informasi pendaftaran.",
    label: "Chat via WhatsApp",
  },
];

const featuredTestimonials = [
  {
    parentName: "Annisa F",
    childName: "Khalisa Nasywa",
    quote:
      "MasyaAllah, banyak kegiatan motorik, pengalaman yang luar biasa, hafalan murojaahnya baik, belajar sholat, dan kebiasaan-kebiasaan baik.",
    avatar: "/modules/testimoni/annisafauziah.webp",
    bubbleClass: "md:-rotate-1",
  },
  {
    parentName: "Tania Peni Larasati",
    childName: "Hakam Manggala Adhitama & Hammam Pandya Ardhana",
    quote:
      "Kami sangat bersyukur melihat perkembangan anak-anak yang tidak hanya cerdas secara akademik, tapi juga memiliki karakter dan nilai-nilai Islami yang kuat.",
    avatar: "/modules/testimoni/taniapenilarasati.webp",
    bubbleClass: "md:translate-y-7 md:rotate-1",
  },
  {
    parentName: "Rani Puspi",
    childName: "Qarira, Faqqih, Tsaqif",
    quote:
      "Kurikulumnya up-to-date, sarpras lengkap, programnya seru, dan guru serta stafnya sabar banget, rasanya seperti keluarga sendiri.",
    avatar: "/modules/testimoni/raniapuspi.webp",
    bubbleClass: "md:-translate-y-3 md:rotate-1",
  },
  {
    parentName: "Fitri Haniffa",
    childName: "Muhammad Raffasya Alhanan",
    quote:
      "TK Zaid Bin Tsabit adalah pilihan terbaik untuk fondasi keimanan dan karakter anak. Para pendidiknya sabar mendampingi tumbuh kembang anak.",
    avatar: "/modules/testimoni/fitrihaniffa.webp",
    bubbleClass: "md:translate-y-5 md:-rotate-1",
  },
  {
    parentName: "Novita Sari",
    childName: "Muhammad Adnan Syafiq",
    quote:
      "Sekolah yang sangat nyaman, pembelajarannya bagus dan membentuk anak lebih mandiri. Anak juga semakin terbiasa dan cinta Al-Qur'an.",
    avatar: "/modules/testimoni/novitasari.webp",
    bubbleClass: "md:-translate-y-4 md:rotate-1",
  },
  {
    parentName: "Rossy",
    childName: "Razkha EL Fatih",
    quote:
      "Alhamdulillah anak kami sangat senang bersekolah di TKIT Zaid Bin Tsabit dan telah membuat banyak kemajuan.",
    avatar: "/modules/testimoni/rossyrosmini.webp",
    bubbleClass: "md:translate-y-8 md:-rotate-1",
  },
  {
    parentName: "Kenny Erza",
    childName: "Rayyan Faeyza Alfarizqi",
    quote:
      "Anak saya terlihat lebih senang belajar, lebih percaya diri, dan berkembang dengan baik setiap harinya.",
    avatar: "/modules/testimoni/kennyerza.webp",
    bubbleClass: "md:-translate-y-2 md:-rotate-1",
  },
  {
    parentName: "Zulvia Paradella Rahmani",
    childName: "Almeera Kanzia Farzana",
    quote:
      "Hafalan Al-Qur'an dan doa sehari-hari semakin banyak. Acara sekolah juga dikemas menarik dan menyenangkan bagi anak-anak.",
    avatar: "/modules/testimoni/zulviaparadellarahmani.webp",
    bubbleClass: "md:translate-y-6 md:rotate-1",
  },
];

function SectionContainer({
  children,
  className = "",
}: Readonly<{
  children: ReactNode;
  className?: string;
}>) {
  return (
    <section className={className}>
      <div className="site-container section-spacing">
        {children}
      </div>
    </section>
  );
}

interface HomeClientContentProps {
  beritaSection: ReactNode;
}

export default function HomeClientContent({ beritaSection }: HomeClientContentProps) {
  const [activeIndex, setActiveIndex] = useState(2);

  return (
    <section className="w-full font-sans">
      <div className="bg-[var(--background)] relative overflow-hidden">
        {/* Hero memenuhi layar pertama (100svh - navbar 7rem - ruang 1.5rem di bawah
            agar garis section berikutnya tetap terlihat); gambar tetap object-cover
            posisi asli, hanya ikut memenuhi ruang yang lebih tinggi. */}
        <div className="flex flex-col lg:flex-row items-stretch min-h-[500px] lg:min-h-[calc(100svh_-_8.5rem)] relative z-20">
          <div className="home-hero-copy flex w-full flex-col justify-center gap-4 pb-16 pt-12 lg:w-[55%] lg:gap-5 lg:pb-16 lg:pt-12 xl:w-[50%] xl:gap-6 xl:pb-20 xl:pt-16 2xl:w-[50%]">
            <span className="text-sm md:text-base font-bold tracking-wider text-[var(--foreground)]">
              Selamat Datang di
            </span>
            <h1 className="text-3xl font-bold leading-tight md:text-4xl lg:text-[2.15rem] xl:text-[2.75rem] 2xl:text-[3.25rem] text-[var(--foreground)]">
              Yayasan Pendidikan Sosial & Keagamaan Zaid bin Tsabit Bandung
            </h1>
            <p className="text-base leading-relaxed text-gray-700 md:text-lg lg:max-w-md xl:max-w-xl">
              Membentuk generasi Qur&apos;ani yang sehat jasmani dan rohani,
              kreatif, mandiri, tangguh, berkarakter, dan berakhlakul karimah
              melalui pembelajaran yang menyenangkan dan bermakna.
            </p>
            <div className="mt-2 lg:mt-4">
              <ButtonLink
                href="/tentang-kami/yayasan"
                size="lg"
              >
                Selengkapnya
              </ButtonLink>
            </div>
            </div>
            <div className="w-full lg:w-[45%] xl:w-[50%] 2xl:w-[55%] flex mt-8 lg:mt-0">
              <img
                src="/modules/primary/hero.webp"
                alt="Hero Image"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full min-h-[400px] lg:min-h-full object-cover object-[80%_top] lg:object-[75%_top] xl:object-right-top rounded-tl-[100px] lg:rounded-t-none lg:rounded-tl-[150px] xl:rounded-tl-[250px] 2xl:rounded-tl-[400px]" 
              />
          </div>
        </div>
      </div>

      <SectionContainer className="bg-[var(--foreground)]">
        <div className="grid overflow-hidden rounded-lg bg-white shadow-sm md:grid-cols-[0.85fr_1.15fr]">
          <div className="flex flex-col justify-center w-full h-full">
            <img 
              loading="lazy"
              decoding="async"
              src="/modules/raw/nocable.webp" 
              alt="Zaid bin Tsabit School" 
              className="w-full h-full object-cover" 
            />
          </div>
          <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">
            <h2 className="text-3xl font-bold text-[var(--foreground)] md:text-4xl">Tentang Kami</h2>
            <p className="mt-6 text-sm text-justify leading-7 text-slate-700 md:text-base">
              KOBER & TK IT Zaid bin Tsabit merupakan lembaga Pendidikan Anak Usia Dini berbasis Islam Terpadu yang berdiri sejak 2006. Sekolah menyelenggarakan program KOBER, TK Kelompok A, dan TK Kelompok B melalui pembelajaran yang menyenangkan, kontekstual, serta berlandaskan nilai-nilai Islam.
            </p>
            <ButtonLink
              href="/tentang-kami" 
              className="mt-7"
            >
              Selengkapnya
            </ButtonLink>
          </div>
        </div>
      </SectionContainer>

      <SectionContainer className="bg-[var(--background)]">
        <div className="grid gap-10 text-center md:grid-cols-3">
          {features.map((feature) => (
            <article key={feature.title} className="mx-auto max-w-sm">
              <div className="mx-auto flex justify-center text-[var(--foreground)]">{feature.icon}</div>
              <h3 className="text-xl font-bold leading-tight text-[var(--foreground)]">{feature.title}</h3>
              <p className="mt-4 text-sm leading-6 text-slate-700">{feature.description}</p>
            </article>
          ))}
        </div>
      </SectionContainer>
      
      <div className="w-full h-72 md:h-[420px] bg-neutral-200 overflow-hidden">
        <iframe 
          className="w-full h-full"
          src="https://www.youtube.com/embed/ajjdBBQIvxo" 
          title="YouTube video player" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
          allowFullScreen
        ></iframe>
      </div>

      <SectionContainer className="bg-[var(--foreground)] text-white">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold md:text-4xl">Program Akademik</h2>
          <p className="mt-6 text-sm leading-7 text-white/85 md:text-base">
            KOBER & TK IT Zaid bin Tsabit menyediakan layanan pendidikan anak usia dini berupa Kelompok Bermain (KOBER) dan Taman Kanak-Kanak Islam Terpadu (TK IT) dengan sistem pembelajaran terpadu berbasis nilai-nilai Islam dan pengembangan karakter anak.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {programs.map((program) => (
            <Link key={program.title} href={program.link} className="group relative min-h-96 overflow-hidden rounded-xl bg-white text-white shadow-sm">
              <img 
                loading="lazy"
                decoding="async"
                src={program.image} 
                alt={program.title} 
                className="absolute inset-0 h-full w-full object-cover" 
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              
              <div className="absolute bottom-5 left-5 right-5 z-10 text-center transition-transform duration-300 group-hover:-translate-y-10">
                <h3 className="text-lg font-bold">{program.title}</h3>
                {program.description && (
                  <p className="mt-2 mb-4 text-sm leading-6 text-white/85 line-clamp-2">{program.description}</p>
                )}
              </div>

              <span
                className={buttonClasses({
                  fullWidth: true,
                  className:
                    "absolute bottom-0 left-0 z-20 translate-y-[calc(100%-12px)] rounded-none py-4 transition-transform duration-300 group-hover:translate-y-0",
                })}
              >
                Selengkapnya
              </span>
            </Link>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer className="bg-[var(--background)]">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-3xl font-bold text-[var(--foreground)] md:text-4xl">
          Jelajahi Kami
        </h2>
        <p className="mt-5 text-sm leading-7 text-slate-700 md:text-base">
          Setiap pengalaman belajar dirancang untuk mendukung tumbuh kembang anak secara holistik melalui pembiasaan Islami, kegiatan sentra, eksplorasi, seni, budaya Sunda, dan kolaborasi bersama keluarga.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        {tabs.map((tab, index) => (
          <Button
            key={index}
            onClick={() => setActiveIndex(index)}
            variant={index === activeIndex ? "secondary" : "outline"}
            size="sm"
            aria-pressed={index === activeIndex}
          >
            {tab.title}
          </Button>
        ))}
      </div>

      <div className="mt-12 grid overflow-hidden rounded-lg md:grid-cols-[0.85fr_1.15fr]">
        <div className="flex flex-col justify-center bg-[var(--foreground)] p-8 text-white md:p-12 lg:p-16">
          <h3 className="text-2xl font-bold md:text-3xl">
            {tabs[activeIndex].title}
          </h3>
          <p className="mt-5 text-sm leading-7 text-white/85 md:text-base">
            {tabs[activeIndex].description}
          </p>
          
          <ButtonLink
            href={tabs[activeIndex].href}
            className="mt-7"
          >
            Selengkapnya
          </ButtonLink>
        </div>

        <div className="relative min-h-[250px] w-full bg-slate-200">
          {tabs[activeIndex].image && (
            <img
              loading="lazy"
              decoding="async"
              src={tabs[activeIndex].image}
              alt={tabs[activeIndex].title}
              className="h-full w-full object-cover"
            />
          )}
        </div>
      </div>

      </SectionContainer>

      <SectionContainer className="bg-[var(--foreground)] text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold md:text-4xl">Testimoni Ayah & Bunda</h2>
          <p className="mt-4 text-sm leading-7 text-white/85 md:text-base">
            Cerita singkat dari keluarga yang mempercayakan tumbuh kembang putra-putrinya bersama Zaid bin Tsabit.
          </p>
        </div>

        <div className="my-24 grid items-start gap-5 md:grid-cols-2 lg:grid-cols-4">
          {featuredTestimonials.map((testimonial, index) => (
            <article
              key={testimonial.parentName}
              className={`relative rounded-2xl p-5 shadow-sm transition-transform duration-300 hover:z-10 hover:scale-[1.02] ${
                index % 2 === 0
                  ? "rounded-tl-sm bg-white text-slate-800"
                  : "rounded-tr-sm bg-[var(--accent)] text-[var(--foreground)]"
              } ${testimonial.bubbleClass}`}
            >
              <div className="flex items-center gap-3">
                <img
                  loading="lazy"
                  decoding="async"
                  src={testimonial.avatar}
                  alt={testimonial.parentName}
                  className="h-12 w-12 shrink-0 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <h3 className="truncate font-bold">{testimonial.parentName}</h3>
                  <p className="truncate text-xs opacity-70">Orang tua dari {testimonial.childName}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6">&ldquo;{testimonial.quote}&rdquo;</p>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center">
          <ButtonLink href="/tentang-kami/testimoni" variant="primary">
            Lihat Semua Testimoni
          </ButtonLink>
        </div>
      </SectionContainer>

      {beritaSection}
      <section className="overflow-hidden bg-[var(--background)]">
        <div className="site-container py-12 md:py-16">
          <div className="grid overflow-hidden rounded-2xl bg-[var(--foreground)] md:grid-cols-[0.85fr_1.15fr]">
            <div className="relative flex min-h-72 flex-col justify-between overflow-hidden p-7 text-white md:p-10">
              <div className="relative">
                <h1 className="mt-4 max-w-xs text-4xl font-bold leading-tight text-white md:text-4xl">
                  Hubungi Kami
                </h1>
              </div>
              <p className="relative mt-10 max-w-sm text-sm leading-6 text-white/75">
                Ikuti aktivitas kami atau tanyakan langsung informasi program kepada tim Zaid bin Tsabit.
              </p>
            </div>

            <div className="border border-slate-200 bg-white p-5 md:p-7">
              <div className="divide-y divide-slate-200">
                {contacts.map((contact) => (
                  <a
                    key={contact.name}
                    href={contact.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 py-5 first:pt-1 last:pb-1"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#043677]/10 p-2.5">
                      <img
                        src={contact.icon}
                        alt=""
                        className="h-full w-full object-contain"
                      />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-bold text-[var(--foreground)]">{contact.name}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{contact.description}</p>
                    </div>
                    <span className="shrink-0 text-sm font-bold text-[var(--foreground)] transition-transform duration-200 group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
