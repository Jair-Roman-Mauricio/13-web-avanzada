"use client";

import { signOut } from "next-auth/react";
import { FiLogOut } from "react-icons/fi";

export function LogoutButton() {
  return (
    <button
      className="inline-flex items-center gap-2 rounded-md border border-red-200 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"
      onClick={() => void signOut({ callbackUrl: "/signIn" })}
      type="button"
    >
      <FiLogOut aria-hidden />
      Salir
    </button>
  );
}
