"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { getProviders, signIn } from "next-auth/react";
import { FaGithub, FaGoogle } from "react-icons/fa";
import { FiMail } from "react-icons/fi";

type Providers = Awaited<ReturnType<typeof getProviders>>;

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [providers, setProviders] = useState<Providers>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    void getProviders().then(setProviders);
  }, []);

  async function handleCredentials(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
      callbackUrl: "/dashboard",
    });

    if (result?.ok) {
      window.location.href = result.url ?? "/dashboard";
      return;
    }

    setError(result?.error ?? "No se pudo iniciar sesion.");
    setLoading(false);
  }

  const googleEnabled = Boolean(providers?.google);
  const githubEnabled = Boolean(providers?.github);

  return (
    <main className="grid min-h-[calc(100vh-73px)] place-items-center px-4 py-10">
      <section className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Iniciar sesion</h1>
          <p className="mt-2 text-sm text-slate-600">Accede con OAuth o con una cuenta registrada por credenciales.</p>
        </div>

        <form className="mt-6 grid gap-4" onSubmit={handleCredentials}>
          <label className="grid gap-1 text-sm font-medium">
            Email
            <input className="rounded-md border border-slate-300 px-3 py-2" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          </label>
          <label className="grid gap-1 text-sm font-medium">
            Contrasena
            <input className="rounded-md border border-slate-300 px-3 py-2" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
          </label>
          {error && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-emerald-700 px-4 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-60" disabled={loading}>
            <FiMail aria-hidden />
            {loading ? "Validando..." : "Iniciar sesion"}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-wide text-slate-400">
          <span className="h-px flex-1 bg-slate-200" />
          OAuth
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        <div className="grid gap-3">
          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-slate-300 px-4 text-sm font-semibold hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50" disabled={!googleEnabled} onClick={() => void signIn("google", { callbackUrl: "/dashboard" })}>
            <FaGoogle aria-hidden />
            Continuar con Google
          </button>
          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-slate-300 px-4 text-sm font-semibold hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50" disabled={!githubEnabled} onClick={() => void signIn("github", { callbackUrl: "/dashboard" })}>
            <FaGithub aria-hidden />
            Continuar con GitHub
          </button>
          {providers && (!googleEnabled || !githubEnabled) && (
            <p className="text-xs text-slate-500">Configura las variables OAuth en `.env` para habilitar los proveedores externos.</p>
          )}
        </div>

        <p className="mt-6 text-center text-sm text-slate-600">
          No tienes cuenta? <Link className="font-semibold text-emerald-700 hover:underline" href="/register">Registrate</Link>
        </p>
      </section>
    </main>
  );
}
