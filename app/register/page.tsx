"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { FiUserPlus } from "react-icons/fi";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (form.password !== form.confirmPassword) {
      setError("Las contrasenas no coinciden.");
      return;
    }

    setLoading(true);
    const response = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        password: form.password,
      }),
    });
    const data = await response.json();

    if (!response.ok) {
      setError(data.error ?? "No se pudo registrar el usuario.");
      setLoading(false);
      return;
    }

    setMessage("Registro exitoso. Redirigiendo a login...");
    window.setTimeout(() => router.push("/signIn"), 900);
  }

  const passwordChecks = [
    ["Minimo 8 caracteres", form.password.length >= 8],
    ["Una mayuscula", /[A-Z]/.test(form.password)],
    ["Una minuscula", /[a-z]/.test(form.password)],
    ["Un numero", /[0-9]/.test(form.password)],
  ];

  return (
    <main className="grid min-h-[calc(100vh-73px)] place-items-center px-4 py-10">
      <section className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold tracking-tight">Crear cuenta</h1>
        <p className="mt-2 text-sm text-slate-600">Registra un usuario con contrasena cifrada y validacion segura.</p>

        <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
          <label className="grid gap-1 text-sm font-medium">Nombre<input className="rounded-md border border-slate-300 px-3 py-2" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required /></label>
          <label className="grid gap-1 text-sm font-medium">Email<input className="rounded-md border border-slate-300 px-3 py-2" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required /></label>
          <label className="grid gap-1 text-sm font-medium">Contrasena<input className="rounded-md border border-slate-300 px-3 py-2" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required /></label>
          <label className="grid gap-1 text-sm font-medium">Confirmar contrasena<input className="rounded-md border border-slate-300 px-3 py-2" type="password" value={form.confirmPassword} onChange={(event) => setForm({ ...form, confirmPassword: event.target.value })} required /></label>

          <div className="grid gap-1 rounded-md bg-slate-50 p-3 text-xs text-slate-600">
            {passwordChecks.map(([label, valid]) => (
              <p key={String(label)} className={valid ? "text-emerald-700" : "text-slate-500"}>{valid ? "OK" : "--"} {label}</p>
            ))}
          </div>

          {error && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
          {message && <p className="rounded-md bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{message}</p>}

          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-emerald-700 px-4 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-60" disabled={loading}>
            <FiUserPlus aria-hidden />
            {loading ? "Creando..." : "Registrarme"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Ya tienes cuenta? <Link className="font-semibold text-emerald-700 hover:underline" href="/signIn">Volver a login</Link>
        </p>
      </section>
    </main>
  );
}
