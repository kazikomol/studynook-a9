"use client";
import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import toast from "react-hot-toast";
import { BookOpen, LayoutDashboard, LogOut, Menu, Moon, Sun, User, X } from "lucide-react";
import { signOut, useSession } from "@/lib/auth-client";

const linkClass =
  "font-medium text-slate-700 hover:text-blue-600 transition-colors dark:text-slate-200 dark:hover:text-blue-400";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const { resolvedTheme, setTheme } = useTheme();

  const handleSignOut = async () => {
    await signOut();
    setIsMenuOpen(false);
    toast.success("Logged out successfully");
    router.push("/login");
    router.refresh();
  };

  const privateLinks = session ? (
    <>
      <Link href="/add-room" className={linkClass} onClick={() => setIsMenuOpen(false)}>
        Add Room
      </Link>
      <Link href="/my-listings" className={linkClass} onClick={() => setIsMenuOpen(false)}>
        My Listings
      </Link>
      <Link href="/my-bookings" className={linkClass} onClick={() => setIsMenuOpen(false)}>
        My Bookings
      </Link>
    </>
  ) : null;

  return (
    <nav className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-blue-600 rounded-xl group-hover:rotate-12 transition-transform">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <span className="font-extrabold text-2xl tracking-tight text-slate-900 dark:text-white">
              StudyNook
            </span>
          </Link>

          <div className="hidden md:flex gap-8 items-center">
            <Link href="/" className={linkClass}>Home</Link>
            <Link href="/rooms" className={linkClass}>Rooms</Link>
            {!isPending && privateLinks}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Toggle dark and light theme"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              className="p-2 rounded-full border border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {mounted && resolvedTheme === "dark" ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            <div className="hidden md:flex items-center gap-4">
              {!isPending && !session ? (
                <>
                  <Link href="/login" className={linkClass}>Login</Link>
                  <Link
                    href="/register"
                    className="font-bold rounded-full px-6 py-2 bg-blue-600 text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700"
                  >
                    Register
                  </Link>
                </>
              ) : session ? (
                <div className="relative group">
                  <button className="flex items-center gap-2 p-1 rounded-full border border-transparent hover:border-slate-200 dark:hover:border-slate-700">
                    <Image
                      width={40}
                      height={40}
                      src={session?.user?.image || "https://avatar.iran.liara.run/public"}
                      alt={session?.user?.name || "User avatar"}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-blue-600/10"
                      unoptimized
                    />
                    <span className="hidden lg:block text-sm font-semibold text-slate-800 dark:text-slate-100">
                      {session?.user?.name}
                    </span>
                  </button>
                  <div className="absolute right-0 top-12 w-56 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl hidden group-hover:flex flex-col py-2 z-50">
                    <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800">
                      <p className="font-bold text-sm text-slate-900 dark:text-white">
                        {session?.user?.name}
                      </p>
                      <p className="text-xs truncate text-slate-500">{session?.user?.email}</p>
                    </div>
                    <Link href="/my-listings" className="px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-3 text-slate-700 dark:text-slate-200">
                      <User className="w-4 h-4" /> My Listings
                    </Link>
                    <Link href="/my-bookings" className="px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-3 text-slate-700 dark:text-slate-200">
                      <LayoutDashboard className="w-4 h-4" /> My Bookings
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className="w-full text-left px-4 py-2 text-sm hover:bg-red-50 dark:hover:bg-red-950 flex items-center gap-3 text-red-600"
                    >
                      <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </div>
                </div>
              ) : null}
            </div>

            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="md:hidden p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden border-t border-slate-100 dark:border-slate-800 px-4 py-4 flex flex-col gap-4 bg-white dark:bg-slate-900">
          <Link href="/" className={linkClass} onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link href="/rooms" className={linkClass} onClick={() => setIsMenuOpen(false)}>Rooms</Link>
          {!isPending && privateLinks}
          {!isPending && !session ? (
            <>
              <Link href="/login" className={linkClass} onClick={() => setIsMenuOpen(false)}>Login</Link>
              <Link href="/register" className={linkClass} onClick={() => setIsMenuOpen(false)}>Register</Link>
            </>
          ) : session ? (
            <button onClick={handleSignOut} className="text-left font-medium text-red-600">
              Logout
            </button>
          ) : null}
        </div>
      )}
    </nav>
  );
}
