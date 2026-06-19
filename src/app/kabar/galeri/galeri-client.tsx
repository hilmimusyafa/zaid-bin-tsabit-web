"use client";

import { useState, useMemo } from "react";
import type { GalleryYear } from "../../../types/gallery";

interface Props {
    galleries: GalleryYear[];
}

export default function GaleriClient({ galleries }: Props) {
    // Tentukan tahun default (tahun pertama yang ada)
    const [selectedYear, setSelectedYear] = useState<string>(
        galleries.length > 0 ? galleries[0].year : ""
    );
    // State untuk membatasi jumlah foto yang tampil
    const [visibleCount, setVisibleCount] = useState<number>(10);

    const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedYear(e.target.value);
        setVisibleCount(10); // reset jumlah foto ke 10 saat tahun diubah
    };

    const handleLoadMore = () => {
        setVisibleCount((prev) => prev + 10);
    };

    // Ambil foto dari tahun yang dipilih
    const currentGallery = useMemo(() => {
        return galleries.find((g) => g.year === selectedYear);
    }, [galleries, selectedYear]);

    const photos = currentGallery?.photos || [];
    const visiblePhotos = photos.slice(0, visibleCount);
    const hasMore = visiblePhotos.length < photos.length;

    if (galleries.length === 0) {
        return (
            <div>
                <h2 className="text-2xl font-bold text-[var(--foreground)] md:text-3xl mb-8">
                    Galeri
                </h2>
                <div className="bg-white p-8 rounded-lg shadow-sm text-center">
                    <p className="text-slate-500">Belum ada album galeri yang tersedia atau URL API belum dikonfigurasi.</p>
                </div>
            </div>
        );
    }

    return (
        <div>
            <div className="mb-16 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h2 className="text-2xl font-bold text-[var(--foreground)] md:text-3xl">
                    Galeri
                </h2>
                <div className="flex items-center gap-3">
                    <label htmlFor="year-filter" className="text-sm font-semibold text-slate-700">Pilih Tahun:</label>
                    <select
                        id="year-filter"
                        value={selectedYear}
                        onChange={handleYearChange}
                        className="px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent text-sm text-slate-700 min-w-[120px]"
                        aria-label="Filter Tahun"
                    >
                        {galleries.map((g) => (
                            <option key={g.year} value={g.year}>
                                {g.year}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {photos.length === 0 ? (
                <div className="bg-white p-8 rounded-lg shadow-sm text-center">
                    <p className="text-slate-500">Belum ada foto di album tahun {selectedYear}.</p>
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                        {visiblePhotos.map((photo) => {
                            // Convert uc?export=view&id=XYZ to thumbnail?id=XYZ&sz=w800 to prevent Google Drive hotlink blocking
                            let imageUrl = photo.imageUrl;
                            if (imageUrl.includes("drive.google.com/uc")) {
                                const urlObj = new URL(imageUrl);
                                const id = urlObj.searchParams.get("id");
                                if (id) {
                                    imageUrl = `https://drive.google.com/thumbnail?id=${id}&sz=w800`;
                                }
                            }

                            return (
                                <div key={photo.id} className="relative aspect-square rounded-lg overflow-hidden bg-slate-100 shadow-sm group">
                                    <img
                                        src={imageUrl}
                                        alt={photo.name}
                                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                        loading="lazy"
                                    />

                                </div>
                            );
                        })}
                    </div>

                    {hasMore && (
                        <div className="mt-10 flex justify-center">
                            <button
                                onClick={handleLoadMore}
                                className="px-6 py-3 bg-[var(--accent)] text-[var(--foreground)] font-bold rounded-full hover:bg-yellow-500 transition-colors shadow-sm"
                            >
                                Tampilkan Lebih Banyak
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
