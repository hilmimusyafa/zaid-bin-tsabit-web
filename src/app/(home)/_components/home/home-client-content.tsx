"use client";

import Link from "next/link";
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
      "Pembelajaran Islam terintegrasi tahsin, tahfidz, akhlak, fiqih, PAI, pengembangan karakter, serta pembiasaan dan kreativitas.",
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
    title: "Kelompok Bermain (Kober)",
    description: "Program untuk anak usia sekitar 3-4 tahun yang mengembangkan kemandirian, sosial, bahasa, dan motorik melalui bermain.",
    image: "/modules/raw/kober.webp",
    link: "/program/kober",
  },
  {
    title: "Taman Kanak-Kanak Islam Terpadu (TKIT)",
    description: "Program Kelompok A dan B untuk anak usia 4-6 tahun dengan pembelajaran Islami, sentra, literasi, numerasi, sains, dan seni.",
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
    description: "Jadwal ekstrakurikuler ini tercantum dalam KSP TK IT Zaid bin Tsabit.",
    href: "/jelajahi-kami/ekstrakurikuler",
    image: "/modules/raw/extracurricular.webp"
  }
];

const contacts = [
    {
    name: "Facebook",
    url: "https://www.facebook.com/zaidbintsabit",
    icon: (
      <img src="/modules/contacts/facebook.png" alt="Facebook" className="h-32 w-32" />
    )
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/zaidbintsabit/",
    icon: (
      <img src="/modules/contacts/instagram.png" alt="Instagram" className="h-32 w-32" />
    )
  },
  {
    name: "WhatsApp",
    url: "https://wa.me/628123456789",
    icon: (
      <img src="/modules/contacts/whatsapp.png" alt="WhatsApp" className="h-32 w-32" />
    )
  }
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
        <div className="flex flex-col lg:flex-row items-stretch min-h-[500px] lg:min-h-[500px] xl:min-h-[650px] 2xl:min-h-[800px] relative z-20">
          <div className="home-hero-copy flex w-full flex-col justify-center gap-4 pb-16 pt-12 lg:w-[55%] lg:gap-5 lg:pb-16 lg:pt-12 xl:w-[50%] xl:gap-6 xl:pb-20 xl:pt-16 2xl:w-[50%]">
            <span className="text-sm md:text-base font-bold tracking-wider text-[var(--foreground)]">
              Selamat Datang di
            </span> 
            <h1 className="text-3xl font-bold leading-tight md:text-4xl lg:text-[2.15rem] xl:text-[2.75rem] 2xl:text-[3.25rem] text-[var(--foreground)]">
              Yayasan Pendidikan & Sosial Zaid Bin Tsabit Bandung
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
                className="w-full h-full min-h-[400px] lg:min-h-full object-cover object-[80%_top] lg:object-[75%_top] xl:object-right-top rounded-tl-[100px] lg:rounded-t-none lg:rounded-tl-[150px] xl:rounded-tl-[250px] 2xl:rounded-tl-[400px]" 
              />
          </div>
        </div>
      </div>

      <SectionContainer className="bg-[var(--foreground)]">
        <div className="grid overflow-hidden rounded-lg bg-white shadow-sm md:grid-cols-[0.85fr_1.15fr]">
          <div className="flex flex-col justify-center w-full h-full">
            <img 
              src="/modules/raw/zaid.webp" 
              alt="Zaid Bin Tsabit School" 
              className="w-full h-full object-cover" 
            />
          </div>
          <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">
            <h2 className="text-3xl font-bold text-[var(--foreground)] md:text-4xl">Tentang Kami</h2>
            <p className="mt-6 text-sm text-justify leading-7 text-slate-700 md:text-base">
              KOBER & TK IT Zaid Bin Tsabit merupakan lembaga Pendidikan Anak Usia Dini berbasis Islam terpadu yang berdiri sejak 2006. Sekolah menyelenggarakan program KOBER, TK Kelompok A, dan TK Kelompok B melalui pembelajaran yang menyenangkan, kontekstual, serta berlandaskan nilai-nilai Islam.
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
            Kober & TK IT Zaid Bin Tsabit menyediakan layanan pendidikan anak usia dini berupa Kelompok Bermain (KOBER) dan Taman Kanak-Kanak Islam Terpadu (TK IT) dengan sistem pembelajaran terpadu berbasis nilai-nilai Islam dan pengembangan karakter anak.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {programs.map((program) => (
            <Link key={program.title} href={program.link} className="group relative min-h-96 overflow-hidden rounded-xl bg-white text-white shadow-sm">
              <img 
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
              src={tabs[activeIndex].image}
              alt={tabs[activeIndex].title}
              className="h-full w-full object-cover"
            />
          )}
        </div>
      </div>

      </SectionContainer>
      {beritaSection}
      <SectionContainer className="bg-[var(--background)] text-center">
        <h2 className="text-3xl font-bold text-[var(--foreground)] md:text-4xl">Hubungi Kami</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {contacts.map((contact) => (
            <article key={contact.name}>
              <a 
                href={contact.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="block p-4 rounded-lg hover:bg-gray-100/10 transition-colors cursor-pointer"
              >
                <div className="flex justify-center">
                  {contact.icon}
                </div>
                <h3 className="mt-5 text-xl font-bold text-[var(--foreground)]">{contact.name}</h3>
              </a>
            </article>
          ))}
        </div>
      </SectionContainer>
    </section>
  );
}
