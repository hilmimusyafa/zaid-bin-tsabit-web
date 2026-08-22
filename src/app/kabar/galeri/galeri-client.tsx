"use client";

import { useState, useMemo } from "react";
import type { GalleryYear } from "../../../types/gallery";
import { Button } from "../../../components/button/button";
import { SectionTitle } from "../../../components/section-title/section-title";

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
                <div className="mb-12">
                    <SectionTitle>Galeri</SectionTitle>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
                    <p className="text-slate-500">
                        Belum ada album galeri yang tersedia atau URL API belum
                        dikonfigurasi.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div>
            <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <SectionTitle>Galeri</SectionTitle>
                <div className="flex items-center gap-3">
                    <label
                        htmlFor="year-filter"
                        className="text-sm font-semibold text-slate-700"
                    >
                        Pilih Tahun:
                    </label>
                    <select
                        id="year-filter"
                        value={selectedYear}
                        onChange={handleYearChange}
                        className="min-w-[120px] rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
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
                <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
                    <p className="text-slate-500">
                        Belum ada foto di album tahun {selectedYear}.
                    </p>
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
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
                                <div
                                    key={photo.id}
                                    className="group relative aspect-square overflow-hidden rounded-2xl bg-[var(--foreground)]/10 shadow-sm"
                                >
                                    <img
                                        src={imageUrl}
                                        alt={photo.name}
                                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                                        loading="lazy"
                                    />
                                </div>
                            );
                        })}
                    </div>

                    {hasMore && (
                        <div className="mt-10 flex justify-center">
                            <Button
                                onClick={handleLoadMore}
                            >
                                Tampilkan Lebih Banyak
                            </Button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
