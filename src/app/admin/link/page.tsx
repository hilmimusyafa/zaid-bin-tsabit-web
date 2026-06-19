"use client";

import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { saveLinkSettingsAction, getLinkSettings } from "../../../actions/settings";
import SubNavbar from "../../../components/subnavbar/subnavbar"; 

// Definisi SectionContainer (sama seperti di file page.tsx)
function SectionContainer({
    children,
    className = " ",
    id,
}: Readonly<{
    children: ReactNode;
    className?: string;
    id?: string;
}>) {
    return (
        <section id={id} className={`px-6 md:px-16 lg:px-24 xl:px-36 py-4 md:py-6 ${className}`}>
        <div className="mx-auto max-w-lg w-full">{children}</div>
        </section>
    );
}

export default function LinkPage() {
    const [linkBrosur, setLinkBrosur] = useState("");
    const [linkPendaftaran, setLinkPendaftaran] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isLoadingData, setIsLoadingData] = useState(true);

    // Load existing link settings dari database
    useEffect(() => {
        async function loadSettings() {
            try {
                const settings = await getLinkSettings();
                setLinkBrosur(settings.linkBrosur);
                setLinkPendaftaran(settings.linkPendaftaran);
            } catch (err) {
                console.error("Error loading settings:", err);
            } finally {
                setIsLoadingData(false);
            }
        }
        loadSettings();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!linkBrosur || !linkPendaftaran) {
        setError("Link Brosur dan Link Pendaftaran harus diisi.");
        return;
        }

        setIsLoading(true);

        try {
        const formData = new FormData();
        formData.append("LINK_BROSUR", linkBrosur);
        formData.append("LINK_PENDAFTARAN", linkPendaftaran);

        const result = await saveLinkSettingsAction(formData);
        if (result && result.error) {
            setError(result.error);
        } else {
            setSuccess("Pengaturan link berhasil disimpan!");
        }
        } catch (err) {
        setError("Terjadi kesalahan saat menyimpan pengaturan.");
        } finally {
        setIsLoading(false);
        }
    };

    return (
        <section className="w-full overflow-hidden bg-[var(--background)] font-sans">
        {/* Header Banner */}
        <div className="relative flex min-h-[230px] items-end bg-neutral-300 px-6 pb-9 md:min-h-[270px] md:px-16 md:pb-11 lg:px-24 xl:px-36">
            <div className="absolute inset-0 bg-gradient-to-b from-neutral-200 via-neutral-400 to-black/85" />
            <div className="relative z-10 mx-auto w-full">
            <h1 className="text-3xl font-bold text-white md:text-4xl">Admin Panel</h1>
            </div>
        </div>

        {/* SubNavbar */}
        <SubNavbar section="admin" ariaLabel="Navigasi Admin" />

        {/* Content Section */}
        <SectionContainer
            id="pengaturan-link"
            className="bg-[var(--background)] pb-28 pt-14 md:pb-40 md:pt-16 lg:pb-48"
        >
            <h2 className="mb-16 text-2xl font-bold text-[var(--foreground)] md:text-3xl mb-8">
            Pengaturan Link
            </h2>

            {/* Loading State */}
            {isLoadingData ? (
            <div className="bg-white rounded-lg outline outline-1 outline-gray-300 p-8 text-center">
                <p className="text-sm text-slate-500">Memuat pengaturan...</p>
            </div>
            ) : (
            /* Window / Card Form (Desain mirip LoginAdminPage) */
            <div className="bg-white rounded-lg outline outline-1 outline-gray-300 ">

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Input LINK_BROSUR */}
                <div className="pb-6">
                <label
                    htmlFor="link_brosur"
                    className="block text-sm font-semibold text-[#0c2b5e] mb-2"
                >
                    LINK_BROSUR
                </label>
                <p className="text-xs text-slate-500 mb-3">
                    Link ini akan digunakan pada tombol &quot;Download Brosur&quot; di footer dan seluruh halaman publik.
                </p>
                <input
                    type="url"
                    id="link_brosur"
                    name="LINK_BROSUR"
                    value={linkBrosur}
                    onChange={(e) => setLinkBrosur(e.target.value)}
                    className="w-full mt-2 px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#FACC15] focus:border-transparent text-sm text-slate-700 transition-all placeholder:text-slate-400"
                    placeholder="Masukkan URL Brosur (contoh: https://drive.google.com/...)"
                    required
                />
                </div>

                {/* Input LINK_PENDAFTARAN */}
                <div className="pb-6">
                <label
                    htmlFor="link_pendaftaran"
                    className="block text-sm font-semibold text-[#0c2b5e] mb-2"
                >
                    LINK_PENDAFTARAN
                </label>
                <p className="text-xs text-slate-500 mb-3">
                    Link ini akan digunakan pada tombol &quot;Daftar Sekarang&quot; di navbar, footer, dan seluruh halaman publik.
                </p>
                <input
                    type="url"
                    id="link_pendaftaran"
                    name="LINK_PENDAFTARAN"
                    value={linkPendaftaran}
                    onChange={(e) => setLinkPendaftaran(e.target.value)}
                    className="w-full mt-2 px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#FACC15] focus:border-transparent text-sm text-slate-700 transition-all placeholder:text-slate-400"
                    placeholder="Masukkan URL Pendaftaran (contoh: https://forms.google.com/...)"
                    required
                />
                </div>

                {/* Error Message */}
                {error && (
                <p className="py-6 text-red-500 text-sm text-center font-medium">{error}</p>
                )}

                {/* Success Message */}
                {success && (
                <p className="py-6 text-green-500 text-sm text-center font-medium">{success}</p>
                )}

                {/* Submit Button */}
                <button
                type="submit"
                disabled={isLoading}
                className="w-full px-8 py-3 bg-[#FACC15] text-[#0c2b5e] font-bold rounded-full hover:bg-yellow-500 transition-colors shadow-md mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                {isLoading ? "Memproses..." : "Simpan"}
                </button>
            </form>
            </div>
            )}
        </SectionContainer>
        </section>
    );
}