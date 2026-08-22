"use client";

import { useState } from "react";

interface DistributionItem {
    label: string;
    value: number;
    color: string;
    description: string;
}

const distributionData: DistributionItem[] = [
    {
        label: "SD Islam / SDIT",
        value: 85,
        color: "#043677",
        description: "85% alumni melanjutkan ke Sekolah Dasar Islam Terpadu",
    },
    {
        label: "SD Negeri",
        value: 10,
        color: "#0284c7",
        description: "10% alumni melanjutkan ke SD Negeri",
    },
    {
        label: "Madrasah Ibtidaiyah (MI)",
        value: 3,
        color: "#f2cf19",
        description: "3% alumni melanjutkan ke Madrasah Ibtidaiyah",
    },
    {
        label: "Sekolah Lainnya",
        value: 2,
        color: "#64748b",
        description: "2% alumni melanjutkan ke sekolah swasta/lainnya",
    },
];

export default function AlumniChart() {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const radius = 65;
    const strokeWidth = 22;
    const center = 90;
    const circumference = 2 * Math.PI * radius;

    let accumulatedPercentage = 0;

    return (
        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8 lg:p-10">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                {/* Left Column: Interactive SVG Donut Chart */}
                <div className="flex flex-col items-center justify-center lg:col-span-5">
                    <div className="relative h-64 w-64 md:h-72 md:w-72">
                        <svg
                            viewBox="0 0 180 180"
                            className="-rotate-90 transform h-full w-full"
                        >
                            {/* Background Circle Track */}
                            <circle
                                cx={center}
                                cy={center}
                                r={radius}
                                fill="transparent"
                                stroke="#f1f5f9"
                                strokeWidth={strokeWidth}
                            />
                            {/* Interactive Donut Slices */}
                            {distributionData.map((item, index) => {
                                const strokeDasharray = `${(item.value / 100) * circumference} ${circumference}`;
                                const strokeDashoffset = -((accumulatedPercentage / 100) * circumference);
                                accumulatedPercentage += item.value;

                                const isHovered = activeIndex === index;

                                return (
                                    <circle
                                        key={item.label}
                                        cx={center}
                                        cy={center}
                                        r={radius}
                                        fill="transparent"
                                        stroke={item.color}
                                        strokeWidth={isHovered ? strokeWidth + 4 : strokeWidth}
                                        strokeDasharray={strokeDasharray}
                                        strokeDashoffset={strokeDashoffset}
                                        className="cursor-pointer transition-all duration-300 hover:opacity-90"
                                        onMouseEnter={() => setActiveIndex(index)}
                                        onMouseLeave={() => setActiveIndex(null)}
                                    />
                                );
                            })}
                        </svg>

                        {/* Center Information Badge */}
                        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                            <span className="text-3xl font-extrabold text-[var(--foreground)] md:text-4xl">
                                {activeIndex !== null
                                    ? `${distributionData[activeIndex].value}%`
                                    : "100%"}
                            </span>
                            <span className="mt-1 max-w-[120px] text-xs font-semibold uppercase tracking-wider text-slate-500">
                                {activeIndex !== null
                                    ? distributionData[activeIndex].label
                                    : "Sebaran Alumni"}
                            </span>
                        </div>
                    </div>
                    <p className="mt-4 text-center text-xs font-medium text-slate-400">
                        * Arahkan kursor / sentuh grafik untuk melihat detail
                    </p>
                </div>

                {/* Right Column: Legend & Visual Progress Bars */}
                <div className="space-y-4 lg:col-span-7">
                    <h4 className="text-lg font-bold text-[var(--foreground)]">
                        Detail Sebaran Sekolah Tujuan Lulusan
                    </h4>

                    <div className="space-y-3.5">
                        {distributionData.map((item, index) => {
                            const isSelected = activeIndex === index;

                            return (
                                <div
                                    key={item.label}
                                    className={`group cursor-pointer rounded-xl border p-4 transition-all duration-200 ${
                                        isSelected
                                            ? "border-slate-300 bg-slate-50 shadow-xs"
                                            : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50"
                                    }`}
                                    onMouseEnter={() => setActiveIndex(index)}
                                    onMouseLeave={() => setActiveIndex(null)}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <span
                                                className="h-3.5 w-3.5 shrink-0 rounded-full transition-transform duration-200 group-hover:scale-125"
                                                style={{ backgroundColor: item.color }}
                                            />
                                            <span className="text-sm font-semibold text-slate-800 md:text-base">
                                                {item.label}
                                            </span>
                                        </div>
                                        <span
                                            className="text-base font-extrabold md:text-lg"
                                            style={{ color: item.color }}
                                        >
                                            {item.value}%
                                        </span>
                                    </div>

                                    {/* Visual Progress Bar */}
                                    <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[var(--foreground)]/10">
                                        <div
                                            className="h-full rounded-full transition-all duration-500"
                                            style={{
                                                width: `${item.value}%`,
                                                backgroundColor: item.color,
                                            }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
