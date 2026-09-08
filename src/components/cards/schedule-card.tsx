interface ScheduleSlot {
    label: string;
    time: string;
}

interface ScheduleCardProps {
    title: string;
    note?: string;
    slots: [string, string][] | ScheduleSlot[];
    className?: string;
}

export function ScheduleCard({
    title,
    note,
    slots,
    className = "",
}: Readonly<ScheduleCardProps>) {
    const formattedSlots = slots.map((slot) =>
        Array.isArray(slot) ? { label: slot[0], time: slot[1] } : slot
    );

    return (
        <article
            className={`rounded-2xl bg-[var(--foreground)] p-7 text-white shadow-[0_18px_45px_rgba(2,25,58,0.16)] md:p-8 ${className}`}
        >
            <h3 className="text-xl font-bold text-[var(--accent)]">{title}</h3>
            {note && (
                <p className="mt-3 text-sm leading-6 text-white/75">{note}</p>
            )}
            <div className="mt-6 space-y-5">
                {formattedSlots.map(({ label, time }) => (
                    <div key={label} className="border-t border-white/15 pt-5">
                        <p className="font-bold">{label}</p>
                        <p className="mt-1 whitespace-pre-line text-sm text-white/80">{time}</p>
                    </div>
                ))}
            </div>
        </article>
    );
}

export default ScheduleCard;
