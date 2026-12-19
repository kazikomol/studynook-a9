import React from "react";
import Link from "next/link";

export const metadata = { title: "StudyNook – Page Not Found" };

export default function NotFound() {
  return (
    <section className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-20">
      <p className="text-7xl font-black text-blue-600">404</p>
      <h1 className="mt-4 text-3xl font-bold text-slate-900 dark:text-white">Page not found</h1>
      <p className="mt-3 max-w-md text-slate-600 dark:text-slate-300">
        The page you are looking for does not exist or may have been moved.
      </p>
      <Link
        href="/"
        className="mt-8 bg-blue-600 text-white font-semibold rounded-xl px-6 py-3 hover:bg-blue-700"
      >
        Back to Home
      </Link>
    </section>
  );
}
