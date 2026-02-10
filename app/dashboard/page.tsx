"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<string>("");

  useEffect(() => {
    const u = localStorage.getItem("steuer4you_demo_user");
    if (!u) {
      router.push("/login");
      return;
    }
    setUser(u);
  }, [router]);

  function logout() {
    localStorage.removeItem("steuer4you_demo_user");
    router.push("/login");
  }

  return (
    <div className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <p className="mt-2 text-zinc-600">Eingeloggt als: {user}</p>

      <div className="mt-6 flex gap-3">
        <button
          onClick={logout}
          className="rounded-xl bg-black px-4 py-2 text-white"
        >
          Logout
        </button>
        <Link className="underline self-center" href="/">
          Zurück zur Startseite
        </Link>
      </div>
    </div>
  );
}
