"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Demo-Login: Passwort = "demo"
    if (password !== "demo") {
      setLoading(false);
      setError('Falsches Passwort. Tipp: "demo"');
      return;
    }

    // "eingeloggt" merken
    localStorage.setItem("steuer4you_demo_user", email || "demo@steuer4you.ch");

    setLoading(false);
    router.push("/dashboard");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <div className="w-full max-w-md rounded-3xl border border-zinc-200 p-6 shadow-sm">
        <h1 className="text-2xl font-semibold">Login</h1>
        <p className="mt-2 text-sm text-zinc-600">
          Demo-Login (Supabase kommt später wieder rein).
        </p>

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <input
            type="email"
            placeholder="E-Mail (optional)"
            className="w-full rounded-xl border px-3 py-2"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder='Passwort (Tipp: "demo")'
            className="w-full rounded-xl border px-3 py-2"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-black px-4 py-2 text-white disabled:opacity-50"
          >
            {loading ? "Einloggen…" : "Einloggen"}
          </button>
        </form>

        <div className="mt-4 text-sm">
          <Link href="/" className="underline">
            Zurück zur Startseite
          </Link>
        </div>
      </div>
    </div>
  );
}
