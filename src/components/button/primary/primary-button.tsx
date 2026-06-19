export default function PrimaryButton({ children, onClick }: { children: React.ReactNode, onClick?: () => void }) {
    return (
        <button className="mt-4 bg-[var(--accent)] hover:bg-[#e6be20] text-[var(--foreground)] font-bold py-3 px-8 rounded-full text-[15px] transition-colors w-fit">
            {children}
        </button>
    );
}