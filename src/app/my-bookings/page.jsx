import React from "react";
import Link from "next/link";
import { headers } from "next/headers";
import CancelBooking from "@/components/CancelBooking";
import RoomImage from "@/components/RoomImage";
import { auth } from "@/lib/auth";

export const metadata = { title: "StudyNook – My Bookings" };

const formatHour = (hour) => `${String(hour).padStart(2, "0")}:00`;

async function fetchMyBookings(token) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/bookings/my`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export default async function MyBookingsPage() {
  const headerList = await headers();
  const tokenResult = await auth.api.getToken({ headers: headerList }).catch(() => null);
  const token = tokenResult?.token || null;
  const bookings = token ? await fetchMyBookings(token) : [];
  const today = new Date().toISOString().split("T")[0];

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">My Bookings</h1>
      <p className="text-slate-600 dark:text-slate-300 mb-8">
        Your study room bookings, with date, time and total cost.
      </p>

      {bookings.length === 0 ? (
        <div className="p-12 text-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
          <p className="mb-4 text-slate-600 dark:text-slate-300 font-medium text-lg">
            You have no bookings yet.
          </p>
          <Link
            href="/rooms"
            className="inline-block bg-blue-600 text-white font-semibold rounded-xl px-5 py-2.5 hover:bg-blue-700"
          >
            Browse Rooms
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => {
            const isConfirmed = booking.status === "confirmed";
            const canCancel = isConfirmed && booking.date >= today;
            return (
              <article
                key={booking._id}
                className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 sm:p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm"
              >
                <div className="relative w-full sm:w-32 h-24 shrink-0 overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
                  <RoomImage src={booking.roomImage} alt={booking.roomName || "Booked study room"} sizes="128px" />
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="font-semibold text-lg text-slate-900 dark:text-white truncate">
                    {booking.roomName || "Study Room"}
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {booking.date} · {formatHour(booking.startHour)}–{formatHour(booking.endHour)}
                  </p>
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 mt-1">
                    Total Cost: ${booking.totalCost}
                  </p>
                  {booking.note ? (
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Note: {booking.note}</p>
                  ) : null}
                  <span
                    className={`inline-block mt-2 rounded-full px-3 py-1 text-xs font-bold ${
                      isConfirmed
                        ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300"
                        : "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300"
                    }`}
                  >
                    {booking.status}
                  </span>
                </div>
                {canCancel && (
                  <div className="shrink-0">
                    <CancelBooking id={booking._id} token={token} />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
