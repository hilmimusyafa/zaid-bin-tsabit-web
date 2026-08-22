interface TableRow {
    title: string;
    description: string;
}

interface DetailTableProps {
    items: [string, string][] | TableRow[];
    gridColsClass?: string;
    className?: string;
}

export function DetailTable({
    items,
    gridColsClass = "md:grid-cols-[180px_1fr]",
    className = "mt-5 overflow-hidden rounded-2xl border border-slate-200 shadow-sm",
}: Readonly<DetailTableProps>) {
    const formattedItems = items.map((item) =>
        Array.isArray(item) ? { title: item[0], description: item[1] } : item
    );

    return (
        <div className={className}>
            {formattedItems.map(({ title, description }) => (
                <div
                    key={title}
                    className={`grid gap-2 border-b border-slate-200 bg-white p-5 last:border-0 ${gridColsClass}`}
                >
                    <p className="font-bold text-[var(--foreground)]">{title}</p>
                    <p className="text-sm leading-6 text-slate-600">
                        {description}
                    </p>
                </div>
            ))}
        </div>
    );
}

export default DetailTable;
