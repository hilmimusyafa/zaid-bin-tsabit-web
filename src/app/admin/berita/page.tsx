"use client";
import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
    getBeritaAll,
    addBerita,
    editBerita,
    deleteBerita,
} from "../../../actions/berita";
import { checkSession } from "../../../actions/users";
import SubNavbar from "../../../components/subnavbar/subnavbar";
import type { BeritaItem } from "../../../types/berita.type";

interface Session {
    userId: number;
    username: string;
}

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
        <section id={id} className={`px-5 sm:px-8 md:px-16 lg:px-24 xl:px-32 ${className}`}>
            <div>{children}</div>
        </section>
    );
}

export default function BeritaAdminPage() {
    const router = useRouter();
    const [session, setSession] = useState<Session | null>(null);
    const [beritaList, setBeritaList] = useState<BeritaItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState<BeritaItem | null>(null);
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        let isMounted = true;

        async function init() {
            try {
                const sessionData = await checkSession();
                if (!sessionData) {
                    router.replace("/auth/login");
                    return;
                }
                if (!isMounted) return;
                setSession(sessionData);

                const data = await getBeritaAll();
                if (!isMounted) return;
                setBeritaList(data);
                setLoading(false);
            } catch (err) {
                console.error("Error initializing page:", err);
                router.replace("/auth/login");
            }
        }

        init();
        return () => {
            isMounted = false;
        };
    }, [router]);

    const refreshData = async () => {
        const data = await getBeritaAll();
        setBeritaList(data);
    };

    const handleAdd = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setIsSubmitting(true);
        const formData = new FormData(e.currentTarget);
        const result = await addBerita(formData);
        if (result?.error) {
            setError(result.error);
            setIsSubmitting(false);
        } else if (result?.success) {
            setShowAddModal(false);
            setIsSubmitting(false);
            await refreshData();
        }
    };

    const handleEdit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setIsSubmitting(true);
        const formData = new FormData(e.currentTarget);
        const result = await editBerita(formData);
        if (result?.error) {
            setError(result.error);
            setIsSubmitting(false);
        } else if (result?.success) {
            setShowEditModal(null);
            setIsSubmitting(false);
            await refreshData();
        }
    };

    const handleDelete = async (beritaId: number) => {
        if (!confirm("Apakah Anda yakin ingin menghapus berita ini?")) return;
        const formData = new FormData();
        formData.append("beritaId", beritaId.toString());
        const result = await deleteBerita(formData);
        if (result?.error) {
            alert(result.error);
        } else if (result?.success) {
            await refreshData();
        }
    };

    const formatDate = (date: Date | string | null) => {
        if (!date) return "-";
        return new Date(date).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[var(--background)]">
                <div className="text-[#0c2b5e] font-semibold text-lg">Memuat...</div>
            </div>
        );
    }

    if (!session) return null;

    return (
        <section className="w-full overflow-hidden bg-[var(--background)] font-sans">
            {/* Header Banner */}
            <div className="relative flex min-h-[230px] items-end bg-neutral-300 px-6 pb-9 md:min-h-[270px] md:px-16 md:pb-11 lg:px-24 xl:px-32">
                <div className="absolute inset-0 bg-gradient-to-b from-neutral-200 via-neutral-400 to-black/85" />
                <div className="relative z-10 mx-auto w-full">
                    <h1 className="text-3xl font-bold text-white md:text-4xl">Admin Panel</h1>
                    <span className="text-sm text-white sm:text-base mt-1 block">
                        Hallo, {session.username}
                    </span>
                </div>
            </div>

            {/* SubNavbar */}
            <SubNavbar section="admin" ariaLabel="Navigasi Admin" />

            {/* Content Section */}
            <SectionContainer
                id="pengaturan-berita"
                className="bg-[var(--background)] pb-28 pt-14 sm:pb-36 sm:pt-20 md:pb-48 md:pt-24"
            >
                {/* Header & Action Button */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-16 gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-[var(--foreground)] md:text-3xl">
                            Manajemen Berita
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            Total: {beritaList.length} berita
                        </p>
                    </div>
                    <button
                        onClick={() => {
                            setShowAddModal(true);
                            setError("");
                        }}
                        className="w-full sm:w-auto px-6 py-2.5 bg-[#FACC15] text-[#0c2b5e] font-bold rounded-full hover:bg-yellow-500 transition-colors shadow-md text-sm"
                    >
                        + Tambah Berita
                    </button>
                </div>

                {/* Grid View News */}
                {beritaList.length === 0 ? (
                    <div className="py-20 text-center">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="mx-auto h-16 w-16 text-slate-200">
                            <path fillRule="evenodd" d="M4.125 3C3.089 3 2.25 3.84 2.25 4.875V18a3 3 0 003 3h15a3 3 0 01-3-3V4.875C17.25 3.839 16.41 3 15.375 3H4.125zM12 9.75a.75.75 0 000 1.5h1.5a.75.75 0 000-1.5H12zm-.75-2.25a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5H12a.75.75 0 01-.75-.75zM6 12.75a.75.75 0 000 1.5h7.5a.75.75 0 000-1.5H6zm-.75 3.75a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5H6a.75.75 0 01-.75-.75zM6 6.75a.75.75 0 00-.75.75v3c0 .414.336.75.75.75h3a.75.75 0 00.75-.75v-3A.75.75 0 009 6.75H6z" clipRule="evenodd" />
                            <path d="M18.75 6.75h1.875c.621 0 1.125.504 1.125 1.125V18a1.5 1.5 0 01-3 0V6.75z" />
                        </svg>
                        <p className="mt-4 text-slate-400 font-medium">Belum ada berita.</p>
                        <p className="text-sm text-slate-300 mt-1">Klik &quot;+ Tambah Berita&quot; untuk mulai.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {beritaList.map((berita) => (
                            <article
                                key={berita.id}
                                className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 outline outline-1 outline-gray-100 hover:outline-gray-200 flex flex-col"
                            >
                                {/* Image Thumbnail */}
                                <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                                    {berita.cover_image_link ? (
                                        <img
                                            src={berita.cover_image_link}
                                            alt={berita.judul}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-12 w-12 text-slate-300">
                                                <path fillRule="evenodd" d="M1.5 6a2.25 2.25 0 012.25-2.25h16.5A2.25 2.25 0 0122.5 6v12a2.25 2.25 0 01-2.25 2.25H3.75A2.25 2.25 0 011.5 18V6zM3 16.06V18c0 .414.336.75.75.75h16.5A.75.75 0 0021 18v-1.94l-2.69-2.689a1.5 1.5 0 00-2.12 0l-.88.879.97.97a.75.75 0 11-1.06 1.06l-5.16-5.159a1.5 1.5 0 00-2.12 0L3 16.061zm10.125-7.81a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                    )}
                                    {/* Status Badge */}
                                    <div className="absolute top-3 left-3">
                                        <span
                                            className={`px-3 py-1 text-xs font-semibold rounded-full backdrop-blur-sm ${berita.published_at
                                                ? "bg-emerald-500/90 text-white"
                                                : "bg-amber-400/90 text-amber-900"
                                                }`}
                                        >
                                            {berita.published_at ? "Published" : "Draft"}
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-8 flex flex-col flex-grow">
                                    <p className="text-xs text-slate-400 font-medium mb-2 flex items-center gap-1.5">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
                                            <path fillRule="evenodd" d="M5.75 2a.75.75 0 01.75.75V4h7V2.75a.75.75 0 011.5 0V4h.25A2.75 2.75 0 0118 6.75v8.5A2.75 2.75 0 0115.25 18H4.75A2.75 2.75 0 012 15.25v-8.5A2.75 2.75 0 014.75 4H5V2.75A.75.75 0 015.75 2z" clipRule="evenodd" />
                                        </svg>
                                        {formatDate(berita.created_at)}
                                    </p>

                                    <h2 className="text-xl font-bold text-slate-900 mb-2 line-clamp-2 group-hover:text-[#0c2b5e] transition-colors">
                                        {berita.judul}
                                    </h2>

                                    <p className="text-xs text-slate-400 mb-3">
                                        Oleh: {berita.uploaded_by}
                                    </p>

                                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 flex-grow">
                                        {berita.markdown_content.replace(/[#*_\[\]()!`]/g, "").slice(0, 120)}
                                    </p>

                                    {/* Action Buttons */}
                                    <div className="flex items-center gap-2 mt-4 pt-4">
                                        <button
                                            onClick={() => {
                                                setShowEditModal(berita);
                                                setError("");
                                            }}
                                            className="w-full sm:w-auto px-6 py-2.5 bg-[#FACC15] text-[#0c2b5e] font-bold rounded-full hover:bg-yellow-500 transition-colors shadow-md text-sm"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(berita.id)}
                                            className="w-full sm:w-auto px-6 py-2.5 bg-[#FACC15] text-[#0c2b5e] font-bold rounded-full hover:bg-yellow-500 transition-colors shadow-md text-sm"
                                        >
                                            Hapus
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </SectionContainer>

            {/* Modal Tambah Berita */}
            {showAddModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-5">
                    <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-7 sm:p-9">
                        <h2 className="text-2xl font-bold text-[#0c2b5e] mb-6">Tambah Berita Baru</h2>
                        <form onSubmit={handleAdd} className="space-y-5">
                            <div>
                                <label className="block text-sm font-semibold text-[#0c2b5e] mb-2">
                                    Judul Berita
                                </label>
                                <input
                                    type="text"
                                    name="judul"
                                    required
                                    placeholder="Masukkan judul berita..."
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FACC15] transition text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-[#0c2b5e] mb-2">
                                    Link Cover Image (opsional)
                                </label>
                                <input
                                    type="url"
                                    name="cover_image_link"
                                    placeholder="https://example.com/gambar.jpg"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FACC15] transition text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-[#0c2b5e] mb-2">
                                    Konten (Markdown)
                                </label>
                                <textarea
                                    name="markdown_content"
                                    required
                                    rows={10}
                                    placeholder="Tulis konten berita menggunakan format Markdown..."
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FACC15] transition text-sm font-mono resize-y"
                                />
                                <p className="text-xs text-slate-400 mt-1">
                                    Mendukung: # Heading, **bold**, *italic*, - list, [link](url)
                                </p>
                            </div>
                            <div className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    name="published"
                                    value="true"
                                    id="add-published"
                                    className="h-4 w-4 rounded border-gray-300 text-[#0c2b5e] focus:ring-[#FACC15]"
                                />
                                <label htmlFor="add-published" className="text-sm font-medium text-slate-700">
                                    Langsung publish
                                </label>
                            </div>
                            {error && (
                                <p className="text-red-500 text-sm text-center font-medium">{error}</p>
                            )}
                            <div className="flex flex-col-reverse sm:flex-row gap-4 mt-6">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowAddModal(false);
                                        setError("");
                                    }}
                                    className="w-full sm:flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-full hover:bg-gray-50 transition-colors"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full sm:flex-1 px-4 py-3 bg-[#FACC15] text-[#0c2b5e] font-bold rounded-full hover:bg-yellow-500 transition-colors disabled:opacity-50"
                                >
                                    {isSubmitting ? "Menyimpan..." : "Simpan"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal Edit Berita */}
            {showEditModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-5">
                    <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-7 sm:p-9">
                        <h2 className="text-2xl font-bold text-[#0c2b5e] mb-6">Edit Berita</h2>
                        <form onSubmit={handleEdit} className="space-y-5">
                            <input type="hidden" name="beritaId" value={showEditModal.id} />
                            <div>
                                <label className="block text-sm font-semibold text-[#0c2b5e] mb-2">
                                    Judul Berita
                                </label>
                                <input
                                    type="text"
                                    name="judul"
                                    required
                                    defaultValue={showEditModal.judul}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FACC15] transition text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-[#0c2b5e] mb-2">
                                    Link Cover Image (opsional)
                                </label>
                                <input
                                    type="url"
                                    name="cover_image_link"
                                    defaultValue={showEditModal.cover_image_link || ""}
                                    placeholder="https://example.com/gambar.jpg"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FACC15] transition text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-[#0c2b5e] mb-2">
                                    Konten (Markdown)
                                </label>
                                <textarea
                                    name="markdown_content"
                                    required
                                    rows={10}
                                    defaultValue={showEditModal.markdown_content}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FACC15] transition text-sm font-mono resize-y"
                                />
                                <p className="text-xs text-slate-400 mt-1">
                                    Mendukung: # Heading, **bold**, *italic*, - list, [link](url)
                                </p>
                            </div>
                            <div className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    name="published"
                                    value="true"
                                    id="edit-published"
                                    defaultChecked={!!showEditModal.published_at}
                                    className="h-4 w-4 rounded border-gray-300 text-[#0c2b5e] focus:ring-[#FACC15]"
                                />
                                <label htmlFor="edit-published" className="text-sm font-medium text-slate-700">
                                    Published
                                </label>
                            </div>
                            {error && (
                                <p className="text-red-500 text-sm text-center font-medium">{error}</p>
                            )}
                            <div className="flex flex-col-reverse sm:flex-row gap-4 mt-6">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowEditModal(null);
                                        setError("");
                                    }}
                                    className="w-full sm:flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-full hover:bg-gray-50 transition-colors"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full sm:flex-1 px-4 py-3 bg-[#FACC15] text-[#0c2b5e] font-bold rounded-full hover:bg-yellow-500 transition-colors disabled:opacity-50"
                                >
                                    {isSubmitting ? "Menyimpan..." : "Simpan Perubahan"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </section>
    );
}