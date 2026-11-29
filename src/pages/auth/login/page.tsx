import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginAction } from "../../../lib/api";
import { Button } from "../../../components/button/button";

export default function LoginAdminPage() {
    const navigate = useNavigate();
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
        } else {
            // redirect('/admin') yang sebelumnya dilakukan server.
            navigate("/admin");
            return;
        }
        } catch {
          // Error jaringan dibiarkan tanpa pesan, seperti sebelumnya.
        } finally {
        setIsLoading(false);
        }
    };

    return (
        <section className="bg-slate-50 font-sans">
          <div className="site-container section-spacing">
            <div className="mx-auto w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-10 md:p-12">
            <div className="mb-8 text-center">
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
                    className="form-control mt-2"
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
                    className="form-control mt-2"
                    placeholder="Masukkan password"
                    required
                />
                </div>

                {error && (
                <p className="py-6 text-red-500 text-sm text-center font-medium">
                    {error}
                </p>
                )}

                <Button
                type="submit"
                disabled={isLoading}
                fullWidth
                size="lg"
                className="mt-4"
                >
                {isLoading ? "Memproses..." : "Login"}
                </Button>
            </form>
            </div>
          </div>
        </section>
    );
}
