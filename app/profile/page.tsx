import { getServerSession } from "next-auth";
import Image from "next/image";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/signIn");

  const user = session.user;
  const rows = [
    ["ID", user.id],
    ["Nombre", user.name ?? "No registrado"],
    ["Email", user.email ?? "No registrado"],
    ["Proveedor", user.provider ?? "credentials"],
  ];

  return (
    <main className="min-h-[calc(100vh-73px)] px-4 py-10 sm:px-6 lg:px-8">
      <section className="mx-auto grid max-w-4xl gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="rounded-lg border border-slate-200 bg-white p-6 text-center shadow-sm">
          {user.image ? (
            <Image className="mx-auto rounded-full border border-slate-200 object-cover" src={user.image} alt={user.name ?? "Usuario"} width={112} height={112} />
          ) : (
            <div className="mx-auto grid h-28 w-28 place-items-center rounded-full bg-emerald-100 text-3xl font-bold text-emerald-800">
              {(user.name ?? user.email ?? "U").slice(0, 1).toUpperCase()}
            </div>
          )}
          <h1 className="mt-4 text-2xl font-bold">{user.name ?? "Usuario"}</h1>
          <p className="mt-1 text-sm text-slate-500">{user.email}</p>
        </aside>

        <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Informacion de sesion</h2>
          <div className="mt-5 divide-y divide-slate-100">
            {rows.map(([label, value]) => (
              <div key={label} className="grid gap-1 py-4 sm:grid-cols-[160px_1fr]">
                <p className="text-sm font-medium text-slate-500">{label}</p>
                <p className="break-all text-sm font-semibold text-slate-900">{value}</p>
              </div>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
