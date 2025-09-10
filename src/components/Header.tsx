"use client";

import { signOut, useSession } from "next-auth/react";
import { redirect, usePathname } from "next/navigation";

export default function Header() {
  const { data: session } = useSession();
  const pathname = usePathname();

  if (!session && pathname !== "/auth/signin") {
    redirect("/auth/signin");
  }

  return (
    <header className="flex h-16 items-center justify-between p-4 border-b border-gray-200">
      <div className="font-bold text-2xl">
        <img src="/logo.png" alt="Logo" className="h-10" />
      </div>
      <div>
        {session ? (
          <button
            onClick={() => signOut()}
            title="Sign Out"
            className="cursor-pointer w-10 h-10 rounded-full bg-rose-400"
          />
        ) : (
          <a
            href="/auth/signin"
            className="px-4 py-2 border border-blue-600 rounded text-blue-600 hover:bg-blue-50 transition"
          >
            Login
          </a>
        )}
      </div>
    </header>
  );
}
