"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { FiLock, FiUser } from "react-icons/fi";
import { LogoutButton } from "@/components/LogoutButton";

export function Navbar() {
  const { data: session, status } = useSession();
  const isAuthenticated = status === "authenticated";

  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link className="inline-flex items-center gap-2 text-base font-bold text-slate-950" href="/">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-emerald-700 text-white">
            <FiLock aria-hidden />
          </span>
          Next Auth App
        </Link>

        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <>
              <Link className="rounded-md px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100" href="/dashboard">
                Dashboard
              </Link>
              <Link className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100" href="/profile">
                <FiUser aria-hidden />
                Perfil
              </Link>
              <LogoutButton />
            </>
          ) : (
            <>
              <Link className="rounded-md px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100" href="/signIn">
                Login
              </Link>
              <Link className="rounded-md bg-slate-950 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-800" href="/register">
                Registro
              </Link>
            </>
          )}
          {isAuthenticated && session.user?.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="hidden h-9 w-9 rounded-full border border-slate-200 object-cover sm:block" src={session.user.image} alt="" />
          )}
        </div>
      </nav>
    </header>
  );
}
