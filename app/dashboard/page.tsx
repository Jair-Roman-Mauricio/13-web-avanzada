import { getServerSession } from "next-auth";
import Link from "next/link";
import { redirect } from "next/navigation";
import { FiShield, FiUserCheck, FiZap } from "react-icons/fi";
import type { IconType } from "react-icons";
import { authOptions } from "@/lib/auth";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/signIn");

  const cards: Array<{ title: string; value: string; Icon: IconType }> = [
    { title: "Estado de sesion", value: "Activa", Icon: FiUserCheck },
    { title: "Proveedor", value: session.user.provider || "credentials", Icon: FiZap },
    { title: "Seguridad activa", value: "JWT, bcrypt y middleware", Icon: FiShield },
  ];

  return (
    <main className="min-h-[calc(100vh-73px)] px-4 py-10 sm:px-6 lg:px-8">
      <section className="mx-auto flex max-w-6xl flex-col gap-8">
        <header className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">Area privada</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">Bienvenido, {session.user.name ?? "usuario"}</h1>
          <p className="mt-2 text-slate-600">{session.user.email}</p>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          {cards.map(({ title, value, Icon }) => (
            <article key={title} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <Icon className="h-6 w-6 text-emerald-700" aria-hidden />
              <p className="mt-4 text-sm text-slate-500">{title}</p>
              <p className="mt-1 text-xl font-bold">{value}</p>
            </article>
          ))}
        </section>

        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Controles disponibles</h2>
          <p className="mt-2 text-slate-600">Tu sesion esta protegida por NextAuth y el middleware bloquea el acceso anonimo a esta ruta.</p>
          <Link className="mt-5 inline-flex rounded-md bg-slate-950 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800" href="/profile">
            Ver perfil
          </Link>
        </div>
      </section>
    </main>
  );
}
