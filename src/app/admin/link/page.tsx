"use client";

import { useState, useEffect } from "react";
import { saveLinkSettingsAction, getLinkSettings } from "../../../actions/settings";
import SubNavbar from "../../../components/subnavbar/subnavbar"; 
import { Button } from "../../../components/button/button";
import { PageHero, PageSection } from "../../../components/layout/page-layout";
import { checkSession } from "../../../actions/users";

export default function LinkPage() {
    const [linkBrosur, setLinkBrosur] = useState("");
    const [linkPendaftaran, setLinkPendaftaran] = useState("");
    const [username, setUsername] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isLoadingData, setIsLoadingData] = useState(true);

    useEffect(() => {
        async function loadSettings() {
            try {
                const [settings, session] = await Promise.all([
                    getLinkSettings(),
                    checkSession(),
                ]);
                setLinkBrosur(settings.linkBrosur);
                setLinkPendaftaran(settings.linkPendaftaran);
                setUsername(session?.username ?? "");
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
        } catch {
        setError("Terjadi kesalahan saat menyimpan pengaturan.");
        } finally {
        setIsLoading(false);
        }
    };

    return (
        <section className="internal-page w-full overflow-hidden bg-[var(--background)] font-sans">
        <PageHero
            title="Admin Panel"
            image="/modules/raw/facilities.webp"
            subtitle={
                <span className="mt-1 block text-sm text-white sm:text-base">
                    Hallo, {username || "..."}
                </span>
            }
        />

        {/* SubNavbar */}
        <SubNavbar section="admin" ariaLabel="Navigasi Admin" />

        {/* Content Section */}
        <PageSection
            id="pengaturan-link"
            className="internal-content-section bg-[var(--background)]"
        >
            <h2 className="mb-12 text-2xl font-bold text-[var(--foreground)] md:text-3xl">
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

            <form onSubmit={handleSubmit} className="space-y-6 p-6 md:p-8">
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
                    className="form-control mt-2"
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
                    className="form-control mt-2"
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
                <Button
                type="submit"
                disabled={isLoading}
                fullWidth
                size="lg"
                className="mt-4"
                >
                {isLoading ? "Memproses..." : "Simpan"}
                </Button>
            </form>
            </div>
            )}
        </PageSection>
        </section>
    );
}
