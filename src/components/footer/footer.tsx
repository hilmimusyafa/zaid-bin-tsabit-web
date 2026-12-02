import Link from '../link/link';
import { ButtonLink } from '../button/button';

interface FooterProps {
    linkBrosur: string;
    linkPendaftaran: string;
}

// Jika link belum diisi (kosong atau '#'), arahkan ke halaman "Coming Soon"
// agar pengunjung tidak kearah '#' yang tidak ada.
function resolveLink(itemName: string, link?: string): string {
    if (!link || link === '#') return `/coming-soon/${itemName}`;
    return link;
}

// Sebelumnya async server component yang memanggil getLinkSettings();
// kini menerima link dari App (yang memuatnya via /api/settings/links).
export function Footer({ linkBrosur, linkPendaftaran }: FooterProps) {

    return (
        <footer className="w-full font-sans">
            {/* Top Call to Action Section */}
            <div className="relative z-20 rounded-t-[30px] bg-[var(--accent)] shadow-md md:rounded-t-3xl">
                <div className="site-container flex flex-col items-center justify-center gap-4 py-8 text-center md:flex-row md:gap-6">
                    <h2 className="text-xl md:text-2xl font-semibold text-[var(--foreground)]">Siap Melangkah ke Depan?</h2>
                    <ButtonLink
                        href={resolveLink('Pendaftaran', linkPendaftaran)}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="outline"
                        fullWidth
                        className="md:w-fit"
                    >
                        Daftar Sekarang
                    </ButtonLink>
                </div>
            </div>

            {/* Main Footer Section */}
            <div className="relative overflow-hidden bg-[var(--foreground)] text-white">
                <div className="site-container relative z-10 pb-12 pt-12 md:pt-16">
                {/* Header row in footer */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 md:mb-16 gap-6 md:gap-8">
                        <div className="flex justify-center md:justify-start w-full md:w-auto">
                            <img 
                                src="/logo/logo-white.png" 
                                alt="Yayasan Pendidikan & Sosial Zaid Bin Tsabit" 
                                className="h-12 md:h-16 w-auto object-contain"
                            />
                        </div>

                        <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto justify-center md:justify-end">
                            <div className="flex gap-3">
                                {/* Facebook */}
                                <Link href="https://www.facebook.com/p/TKIT-Zaid-bin-Tsabit-Bandung-100057408280801/" className="p-2 border border-white rounded-full hover:bg-white hover:text-[#0b3b75] transition-colors flex items-center justify-center w-9 h-9">
                                    <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-2.165c0-.986.512-1.835 1.815-1.835h2.185v-4h-3.155c-3.177 0-4.845 2.128-4.845 5.066v2.934z"/>
                                    </svg>
                                </Link>

                                {/* Instagram */}
                                <Link href="https://www.instagram.com/zaidbintsabit_" className="p-2 border border-white rounded-full hover:bg-white hover:text-[#0b3b75] transition-colors flex items-center justify-center w-9 h-9">
                                    <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                                    </svg>
                                </Link>

                                {/* WhatsApp */}
                                <Link href="https://wa.me/message/JDQAWFIWNDMSA1" className="p-2 border border-white rounded-full hover:bg-white hover:text-[#0b3b75] transition-colors flex items-center justify-center w-9 h-9">
                                    <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M20.52 3.449C18.24 1.245 15.24 0 12.04 0 5.46 0 .11 5.352.11 11.928c0 2.096.549 4.14 1.595 5.945L0 24l6.335-1.652c1.746.943 3.71 1.444 5.71 1.444h.004c6.58 0 11.93-5.352 11.93-11.928 0-3.198-1.24-6.206-3.46-8.415zm-8.476 18.151h-.003c-1.774 0-3.513-.476-5.035-1.378l-.361-.214-3.74.98.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c0-5.445 4.43-9.875 9.88-9.875 2.64 0 5.12 1.028 6.98 2.896 1.86 1.865 2.89 4.342 2.89 6.98 0 5.446-4.43 9.877-9.875 9.877zm5.42-7.403c-.297-.149-1.758-.868-2.03-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.298-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.463 1.065 2.876 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347z"/>
                                    </svg>
                                </Link>
                            </div>
                            <ButtonLink
                                href={resolveLink('Brosur', linkBrosur)}
                                target="_blank" 
                                rel="noopener noreferrer"
                                fullWidth
                                className="sm:w-fit"
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                                Download Brosur
                            </ButtonLink>
                        </div>
                    </div>

                    {/* Links Grid */}
                    <div className="mb-16 grid grid-cols-1 gap-x-8 gap-y-10 text-center text-sm sm:grid-cols-2 sm:text-left lg:grid-cols-5">
                        <div className="flex flex-col gap-3">
                            <h3 className="font-bold text-base mb-1">Beranda</h3>
                            <Link href="#" className="text-gray-200 hover:text-white transition-colors">Kontak</Link>
                            <a
                                href={resolveLink('Pendaftaran', linkPendaftaran)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-200 hover:text-white transition-colors"
                            >
                                Pendaftaran
                            </a>
                        </div>
                        
                        <div className="flex flex-col gap-3">
                            <h3 className="font-bold text-base mb-1">Tentang Kami</h3>
                            <Link href="/tentang-kami/yayasan" className="text-gray-200 hover:text-white transition-colors">Deskripsi & Sejarah</Link>
                            <Link href="/tentang-kami/visi-misi" className="text-gray-200 hover:text-white transition-colors">Visi, Misi & Core Values</Link>
                            <Link href="/tentang-kami/alumni-sebaran" className="text-gray-200 hover:text-white transition-colors">Alumni & Sebaran</Link>
                            <Link href="/tentang-kami/success-story" className="text-gray-200 hover:text-white transition-colors">Success Story</Link>
                            <Link href="/tentang-kami/tenaga-pengajar" className="text-gray-200 hover:text-white transition-colors">Guru & Staff</Link>
                            <Link href="/tentang-kami/testimoni" className="text-gray-200 hover:text-white transition-colors">Testimoni</Link>
                        </div>

                        <div className="flex flex-col gap-3">
                            <h3 className="font-bold text-base mb-1">Program</h3>
                            <Link href="/program/kober" className="text-gray-200 hover:text-white transition-colors">Kelompok Bermain (KOBER)</Link>
                            <Link href="/program/tkit" className="text-gray-200 hover:text-white transition-colors">Taman Kanak-kanak (TK)</Link>
                        </div>

                        <div className="flex flex-col gap-3">
                            <h3 className="font-bold text-base mb-1">Jelajahi Kami</h3>
                            <Link href="/jelajahi-kami/kurikulum" className="text-gray-200 hover:text-white transition-colors">Kurikulum</Link>
                            <Link href="/jelajahi-kami/jadwal" className="text-gray-200 hover:text-white transition-colors">Jadwal</Link>
                            <Link href="/jelajahi-kami/ekstrakurikuler" className="text-gray-200 hover:text-white transition-colors">Ekstrakurikuler</Link>
                            <Link href="/jelajahi-kami/galeri-foto" className="text-gray-200 hover:text-white transition-colors">Galeri Foto</Link>
                            <Link href="/jelajahi-kami/galeri-video" className="text-gray-200 hover:text-white transition-colors">Galeri Video</Link>
                        </div>

                        <div className="flex flex-col gap-3">
                            <h3 className="font-bold text-base mb-1">Berita & Galeri</h3>
                            <Link href="/kabar/berita" className="text-gray-200 hover:text-white transition-colors">Berita</Link>
                            <Link href="/kabar/galeri" className="text-gray-200 hover:text-white transition-colors">Galeri</Link>
                        </div>
                    </div>

                    <div className="border-t border-white/20 pt-6 mt-8 flex justify-center md:justify-start">
                        <p className="text-sm font-semibold text-white text-center">
                            ©{new Date().getFullYear()}. KOBER & TK IT Zaid bin Tsabit Bandung. All Rights Reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
