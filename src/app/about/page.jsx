import React from "react";
import Link from "next/link";

export const metadata = { title: "StudyNook – About" };

export default function AboutPage() {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <h1 className="text-4xl font-black text-slate-900 dark:text-white">About StudyNook</h1>
      <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
        StudyNook is a library study room booking platform for students. Anyone
        who controls a private study room — for example a room inside a
        university library — can list it with its floor, seat capacity, hourly
        rate and amenities. Registered students can then browse, search and
        filter those rooms and book one for a specific date and time slot.
      </p>
      <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">
        The platform automatically prevents double-booking with time-conflict
        detection, so two students can never reserve the same room at the same
        time. Room owners manage their own listings, and every user gets a
        dashboard to view or cancel their bookings.
      </p>
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
        {[
          ["Search & Filter", "Find rooms by name, amenities and hourly rate."],
          ["No Double-Booking", "Overlapping time slots are rejected automatically."],
          ["Owner Dashboard", "Add, edit and delete your own room listings."],
        ].map(([title, text]) => (
          <div
            key={title}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6"
          >
            <h2 className="font-bold text-slate-900 dark:text-white">{title}</h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{text}</p>
          </div>
        ))}
      </div>
      <Link
        href="/rooms"
        className="inline-block mt-10 bg-blue-600 text-white font-semibold rounded-xl px-6 py-3 hover:bg-blue-700"
      >
        Explore Rooms
      </Link>
    </section>
  );
}
