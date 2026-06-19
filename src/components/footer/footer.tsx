import React from 'react';
import Link from 'next/link';
import { getLinkSettings } from '../../actions/settings';

export async function Footer() {
    const { linkBrosur, linkPendaftaran } = await getLinkSettings();

    return (
        <footer className="w-full font-sans">
            {/* Top Call to Action Section */}
            <div className="bg-[var(--accent)] py-8 px-6 flex flex-col md:flex-row justify-center items-center gap-4 md:gap-6 shadow-md relative z-20 rounded-t-[30px] md:rounded-t-3xl text-center">
                <h2 className="text-xl md:text-2xl font-semibold text-[var(--foreground)]">Siap Melangkah ke Depan?</h2>
                <a 
                    href={linkPendaftaran || '#'} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 border-[2.5px] border-[var(--foreground)] text-[var(--foreground)] font-semibold rounded-full hover:bg-[var(--foreground)] hover:text-[var(--accent)] transition-colors bg-transparent w-full md:w-auto inline-block text-center"
                >
                    Daftar Sekarang
                </a>
            </div>

            {/* Main Footer Section */}
            <div className="bg-[var(--foreground)] text-white pt-12 md:pt-16 pb-12 px-6 md:px-16 lg:px-36 relative overflow-hidden">
                <div className="relative z-10 mx-auto">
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
                                <Link href="#" className="p-2 border border-white rounded-full hover:bg-white hover:text-[#0b3b75] transition-colors flex items-center justify-center w-9 h-9">
                                    <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35C.597 0 0 .597 0 1.325v21.351C0 23.403.597 24 1.325 24h11.494v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.794.715-1.794 1.763v2.312h3.587l-.467 3.622h-3.12v9.294h6.116c.729 0 1.324-.597 1.324-1.324v-21.35C24 .597 23.403 0 22.675 0z"/></svg>
                                </Link>
                                <Link href="#" className="p-2 border border-white rounded-full hover:bg-white hover:text-[#0b3b75] transition-colors flex items-center justify-center w-9 h-9">
                                    <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35C.597 0 0 .597 0 1.325v21.351C0 23.403.597 24 1.325 24h11.494v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.794.715-1.794 1.763v2.312h3.587l-.467 3.622h-3.12v9.294h6.116c.729 0 1.324-.597 1.324-1.324v-21.35C24 .597 23.403 0 22.675 0z"/></svg>
                                </Link>
                            </div>
                            <a 
                                href={linkBrosur || '#'} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="px-4 py-2.5 bg-[var(--accent)] text-[var(--foreground)] font-bold rounded-full flex items-center justify-center gap-2 hover:bg-[#e6be20] transition-colors w-full sm:w-auto text-sm"
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                                Download Brosur
                            </a>
                        </div>
                    </div>

                    {/* Links Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10 mb-16 text-sm text-center sm:text-left">
                        <div className="flex flex-col gap-3">
                            <h3 className="font-bold text-base mb-1">Beranda</h3>
                            <Link href="#" className="text-gray-200 hover:text-white transition-colors">Kontak</Link>
                            <a href={linkPendaftaran || '#'} target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:text-white transition-colors">Pendaftaran</a>
                        </div>
                        
                        <div className="flex flex-col gap-3">
                            <h3 className="font-bold text-base mb-1">Tentang Kami</h3>
                            <Link href="/tentang-kami/yayasan" className="text-gray-200 hover:text-white transition-colors">Yayasan</Link>
                            <Link href="/tentang-kami/visi-misi" className="text-gray-200 hover:text-white transition-colors">Visi & Misi</Link>
                            <Link href="/tentang-kami/tenaga-pengajar" className="text-gray-200 hover:text-white transition-colors">Tenaga Pengajar</Link>
                            <Link href="/tentang-kami/fasilitas" className="text-gray-200 hover:text-white transition-colors">Fasilitas</Link>
                            <Link href="/tentang-kami/kehidupan-islami" className="text-gray-200 hover:text-white transition-colors">Kehidupan Islami</Link>
                            <Link href="/tentang-kami/kehidupan-sekolah" className="text-gray-200 hover:text-white transition-colors">Kehidupan Sekolah</Link>
                            <Link href="/tentang-kami/testimoni" className="text-gray-200 hover:text-white transition-colors">Testimoni</Link>
                        </div>

                        <div className="flex flex-col gap-3">
                            <h3 className="font-bold text-base mb-1">Program</h3>
                            <Link href="/program/kober" className="text-gray-200 hover:text-white transition-colors">KOBER</Link>
                            <Link href="/program/tkir" className="text-gray-200 hover:text-white transition-colors">TKIT</Link>
                        </div>

                        <div className="flex flex-col gap-3">
                            <h3 className="font-bold text-base mb-1">Berita & Galeri</h3>
                            <Link href="/kabar/berita" className="text-gray-200 hover:text-white transition-colors">Berita</Link>
                            <Link href="/kabar/galeri" className="text-gray-200 hover:text-white transition-colors">Galeri</Link>
                        </div>
                    </div>

                    <div className="border-t border-white/20 pt-6 mt-8 flex justify-center md:justify-start">
                        <p className="text-sm font-semibold text-white text-center">
                            ©{new Date().getFullYear()}. TK Zaid Bin Tsabit Bandung. All Rights Reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
