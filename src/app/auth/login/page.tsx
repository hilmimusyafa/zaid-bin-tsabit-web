"use client";
import { useState } from "react";
import type { ReactNode } from "react";
import { loginAction } from "../../../actions/auth";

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
        <section id={id} className={`px-6 md:px-16 lg:px-24 xl:px-36 py-4 md:py-6 ${className}`}>
        <div className="mx-auto max-w-lg w-full">{children}</div>
        </section>
    );
}

export default function LoginAdminPage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (!username || !password) {
        setError("Username dan password harus diisi.");
        return;
        }

        setIsLoading(true);
        
        try {
        const formData = new FormData();
        formData.append("username", username);
        formData.append("password", password);
        
        const result = await loginAction(formData);
        if (result && result.error) {
            setError(result.error);
        }
        } catch (err) {
        } finally {
        setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--background)] font-sans p-4">
        <SectionContainer className="w-full">
            <div className="bg-white rounded-lg shadow-lg p-10 md:p-12">
            <div className="py-6 text-center mb-8">
                <h1 className="text-3xl font-bold text-[#0c2b5e]">Login Admin</h1>
                <p className="mt-2 text-sm text-slate-600">
                Silakan login untuk mengakses panel admin.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="pb-6">
                <label htmlFor="username" className="block text-sm font-semibold text-[#0c2b5e] mb-4">
                    Username
                </label>
                <input
                    type="text"
                    id="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full mt-2 px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#FACC15] focus:border-transparent text-sm text-slate-700 transition-all placeholder:text-slate-400"
                    placeholder="Masukkan username"
                    required
                />
                </div>

                <div className="pb-6">
                <label htmlFor="password" className="block text-sm font-semibold text-[#0c2b5e] mb-2">
                    Password
                </label>
                <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full mt-2 px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#FACC15] focus:border-transparent text-sm text-slate-700 transition-all placeholder:text-slate-400"
                    placeholder="Masukkan password"
                    required
                />
                </div>

                {error && (
                <p className="py-6 text-red-500 text-sm text-center font-medium">
                    {error}
                </p>
                )}

                <button
                type="submit"
                disabled={isLoading}
                className="w-full px-8 py-3 bg-[#FACC15] text-[#0c2b5e] font-bold rounded-full hover:bg-yellow-500 transition-colors shadow-md mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                {isLoading ? "Memproses..." : "Login"}
                </button>
            </form>
            </div>
        </SectionContainer>
        </div>
    );
}