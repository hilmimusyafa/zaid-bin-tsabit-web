interface DotListProps {
    items: string[];
    className?: string;
    itemClassName?: string;
}

export function DotList({
    items,
    className = "space-y-3",
    itemClassName = "flex gap-3 text-sm leading-7 text-slate-700",
}: Readonly<DotListProps>) {
    return (
        <ul className={className}>
            {items.map((item) => (
                <li key={item} className={itemClassName}>
                    <span
                        aria-hidden="true"
                        className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]"
                    />
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    );
}

export default DotList;
