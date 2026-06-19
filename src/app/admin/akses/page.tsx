"use client";
import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
    getUsers,
    getUserCount,
    addUser,
    editUser,
    deleteUser,
    seedUser,
    checkSession
} from "../../../actions/users";
import { logoutAction } from "../../../actions/auth";
import SubNavbar from "../../../components/subnavbar/subnavbar";

interface User {
    id: number;
    username: string;
    created_at: string;
}

interface Session {
    userId: number;
    username: string;
}

// SectionContainer dengan padding horizontal yang lebih lega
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

export default function AksesPage() {
    const router = useRouter();
    const [users, setUsers] = useState<User[]>([]);
    const [userCount, setUserCount] = useState(0);
    const [session, setSession] = useState<Session | null>(null);
    const [loading, setLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState<User | null>(null);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        let isMounted = true;

        async function init() {
            try {
                const sessionData = await checkSession();
                if (!sessionData) {
                    router.replace('/admin/login');
                    return;
                }
                if (!isMounted) return;
                setSession(sessionData);

                await seedUser();
                const [usersData, countData] = await Promise.all([
                    getUsers(),
                    getUserCount()
                ]);
                if (!isMounted) return;
                setUsers(usersData as User[]);
                setUserCount(countData);
                setLoading(false);
            } catch (err) {
                console.error('Error initializing page:', err);
                router.replace('/admin/login');
            }
        }

        init();
        return () => {
            isMounted = false;
        };
    }, [router]);

    const refreshData = async () => {
        const [usersData, countData] = await Promise.all([
            getUsers(),
            getUserCount()
        ]);
        setUsers(usersData as User[]);
        setUserCount(countData);
    };

    const handleAddUser = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setIsLoading(true);
        const formData = new FormData(e.currentTarget);
        const result = await addUser(formData);
        if (result?.error) {
            setError(result.error);
            setIsLoading(false);
        } else if (result?.success) {
            setShowAddModal(false);
            setIsLoading(false);
            await refreshData();
        }
    };

    const handleEditUser = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setIsLoading(true);
        const formData = new FormData(e.currentTarget);
        const result = await editUser(formData);
        if (result?.error) {
            setError(result.error);
            setIsLoading(false);
        } else if (result?.success) {
            setShowEditModal(null);
            setIsLoading(false);
            await refreshData();
        }
    };

    const handleDeleteUser = async (userId: number) => {
        if (!confirm("Apakah Anda yakin ingin menghapus user ini?")) return;
        const formData = new FormData();
        formData.append("userId", userId.toString());
        const result = await deleteUser(formData);
        if (result?.error) {
            alert(result.error);
        } else if (result?.success) {
            await refreshData();
        }
    };

    const handleLogout = async () => {
        await logoutAction();
        router.push('/admin/login');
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
            <div className="relative flex min-h-[230px] items-end bg-neutral-300 px-6 pb-9 md:min-h-[270px] md:px-16 md:pb-11 lg:px-24 xl:px-32">
                <div className="absolute inset-0 bg-gradient-to-b from-neutral-200 via-neutral-400 to-black/85" />
                <div className="relative z-10 mx-auto w-full">
                    <h1 className="text-3xl font-bold text-white md:text-4xl">
                        Admin Panel
                    </h1>
                    <span className="text-sm text-white sm:text-base mt-1 block">
                        Hallo, {session.username}
                    </span>
                </div>
            </div>

            <SubNavbar section="admin" ariaLabel="Navigasi Admin" />

            <SectionContainer
                id="pengaturan-akses"
                className="bg-[var(--background)] pb-28 pt-14 sm:pb-36 sm:pt-20 md:pb-48 md:pt-24"
            >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <h2 className="text-2xl font-bold text-[var(--foreground)] md:text-3xl">
                        Daftar User
                    </h2>
                    
                    <div className="flex gap-2">
                        <button 
                            onClick={handleLogout}
                            className="w-full sm:w-auto px-6 py-2.5 bg-[#fa003f] text-[#0c2b5e] font-bold rounded-full hover:bg-yellow-500 transition-colors shadow-md text-sm"
                        >
                            Logout
                        </button>
                        <button 
                            onClick={() => {
                                setShowAddModal(true);
                                setError("");
                            }}
                            className="w-full sm:w-auto px-6 py-2.5 bg-[#FACC15] text-[#0c2b5e] font-bold rounded-full hover:bg-yellow-500 transition-colors shadow-md text-sm"
                        >
                            Tambah User
                        </button>
                    </div>
                </div>

                <p className="text-sm text-slate-500 mt-2 mb-16">
                    Logged in as: <span className="font-semibold">{session.username}</span> • Total: {userCount} user
                </p>

                <div className="mx-auto max-w-7xl">
                    {/* User List Card - padding dan ukuran lebih besar */}
                    <div className="bg-[var(--background)] rounded-lg shadow-md overflow-hidden">
                        {users.length === 0 ? (
                            <div className="p-10 text-center text-slate-500">
                                Belum ada user terdaftar.
                            </div>
                        ) : (
                            <div className="divide-y divide-gray-100">
                                {users.map((user) => (
                                    <div
                                        key={user.id}
                                        className="px-6 py-4 sm:px-8 sm:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 hover:bg-gray-50/80 transition-colors"
                                    >
                                        {/* Kiri: avatar dan info */}
                                        <div className="flex items-center gap-5 min-w-0">
                                            <div className="min-w-0">
                                                <div className="flex items-center gap-2 flex-wrap">
                                                    <p className="font-semibold text-slate-800 text-lg sm:text-xl truncate">
                                                        {user.username}
                                                    </p>
                                                    {session.userId === user.id && (
                                                        <span className="text-xs bg-blue-100 text-blue-700 px-4 py-1 rounded-lg whitespace-nowrap border border-blue-300">
                                                            Anda
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-sm text-slate-400 mt-1">
                                                    Dibuat: {new Date(user.created_at).toLocaleDateString('id-ID')}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Kanan: tombol aksi dengan spacing besar */}
                                        <div className="flex gap-4 self-start sm:self-center flex-shrink-0">
                                            <button
                                                onClick={() => {
                                                    setShowEditModal(user);
                                                    setError("");
                                                }}
                                                className="px-5 py-2.5 sm:px-6 sm:py-3 bg-blue-50 text-blue-600 text-sm font-medium rounded-full hover:bg-blue-100 transition-colors"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDeleteUser(user.id)}
                                                className="px-5 py-2.5 sm:px-6 sm:py-3 bg-red-50 text-red-600 text-sm font-medium rounded-full hover:bg-red-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                                                disabled={session.userId === user.id || userCount <= 1}
                                                title={
                                                    session.userId === user.id
                                                        ? 'Tidak bisa hapus diri sendiri'
                                                        : userCount <= 1
                                                            ? 'Minimal 1 user harus ada'
                                                            : 'Hapus user'
                                                }
                                            >
                                                Hapus
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </SectionContainer>

            {/* Add User Modal - lebih lega */}
            {showAddModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-5">
                    <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-7 sm:p-9">
                        <h2 className="text-2xl font-bold text-[#0c2b5e] mb-6">Tambah User Baru</h2>
                        <form onSubmit={handleAddUser} className="space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-[#0c2b5e] mb-2">
                                    Username
                                </label>
                                <input
                                    type="text"
                                    name="username"
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FACC15] transition"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-[#0c2b5e] mb-2">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    name="password"
                                    required
                                    minLength={6}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FACC15] transition"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-[#0c2b5e] mb-2">
                                    Konfirmasi Password
                                </label>
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    required
                                    minLength={6}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FACC15] transition"
                                />
                            </div>
                            {error && (
                                <p className="text-red-500 text-sm text-center font-medium">
                                    {error}
                                </p>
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
                                    disabled={isLoading}
                                    className="w-full sm:flex-1 px-4 py-3 bg-[#FACC15] text-[#0c2b5e] font-bold rounded-full hover:bg-yellow-500 transition-colors disabled:opacity-50"
                                >
                                    {isLoading ? "Menyimpan..." : "Simpan"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Edit User Modal - lebih lega */}
            {showEditModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-5">
                    <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-7 sm:p-9">
                        <h2 className="text-2xl font-bold text-[#0c2b5e] mb-6">Edit User</h2>
                        <form onSubmit={handleEditUser} className="space-y-6">
                            <input type="hidden" name="userId" value={showEditModal.id} />
                            <div>
                                <label className="block text-sm font-semibold text-[#0c2b5e] mb-2">
                                    Username
                                </label>
                                <input
                                    type="text"
                                    name="username"
                                    defaultValue={showEditModal.username}
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FACC15] transition"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-[#0c2b5e] mb-2">
                                    Password Baru (kosongkan jika tidak ingin mengubah)
                                </label>
                                <input
                                    type="password"
                                    name="password"
                                    minLength={6}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FACC15] transition"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-[#0c2b5e] mb-2">
                                    Konfirmasi Password Baru
                                </label>
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    minLength={6}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FACC15] transition"
                                />
                            </div>
                            {error && (
                                <p className="text-red-500 text-sm text-center font-medium">
                                    {error}
                                </p>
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
                                    disabled={isLoading}
                                    className="w-full sm:flex-1 px-4 py-3 bg-[#FACC15] text-[#0c2b5e] font-bold rounded-full hover:bg-yellow-500 transition-colors disabled:opacity-50"
                                >
                                    {isLoading ? "Menyimpan..." : "Simpan"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </section>
    );
}