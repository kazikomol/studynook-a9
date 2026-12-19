"use client";
import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient, useSession } from "@/lib/auth-client";

const formatHour = (hour) => `${String(hour).padStart(2, "0")}:00`;
const START_HOURS = Array.from({ length: 13 }, (_, i) => 8 + i); // 08:00–20:00

export default function BookingButton({ room }) {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [date, setDate] = useState("");
  const [startHour, setStartHour] = useState(9);
  const [endHour, setEndHour] = useState(10);
  const [note, setNote] = useState("");

  const today = useMemo(() => new Date().toISOString().split("T")[0], []);
  const hourlyRate = Number(room?.hourlyRate) || 0;
  const totalCost = Math.max(0, endHour - startHour) * hourlyRate;
  const endOptions = START_HOURS.concat(21).filter((hour) => hour > startHour);

  if (isPending) {
    return (
      <button disabled className="w-full rounded-xl bg-slate-300 text-white font-bold py-3 cursor-wait">
        Loading…
      </button>
    );
  }

  if (!session) {
    return (
      <Link
        href={`/login?callbackUrl=${encodeURIComponent(`/rooms/${room?._id}`)}`}
        className="block w-full text-center rounded-xl bg-blue-600 text-white font-bold py-3 hover:bg-blue-700 shadow-lg"
      >
        Login to Book
      </Link>
    );
  }

  const handleStartChange = (value) => {
    const nextStart = Number(value);
    setStartHour(nextStart);
    if (endHour <= nextStart) setEndHour(nextStart + 1);
  };

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    if (!date || date < today) {
      toast.error("Please choose today or a future date.");
      return;
    }
    if (endHour <= startHour) {
      toast.error("End time must be after start time.");
      return;
    }
    setIsSubmitting(true);
    try {
      const { data: tokenData } = await authClient.token();
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${tokenData?.token}`,
        },
        body: JSON.stringify({
          roomId: room?._id,
          date,
          startHour,
          endHour,
          note: note.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data?.message || "Failed to book this room. Please try another time slot.");
        return;
      }
      toast.success("Room booked successfully!");
      setIsOpen(false);
      router.refresh();
    } catch {
      toast.error("Something went wrong with the booking.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full h-12 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 outline-none focus:border-blue-600";
  const labelClass = "block text-sm font-bold text-slate-700 dark:text-slate-200 mb-1.5";

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="w-full rounded-xl bg-blue-600 text-white font-bold py-3 hover:bg-blue-700 shadow-lg"
      >
        Book Now
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Book {room?.roomName}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Pick a date and time slot. Bookings run on the hour.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close booking form"
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-slate-700 dark:hover:text-white text-2xl leading-none"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleConfirmBooking} className="mt-5 space-y-4">
              <div>
                <label htmlFor="booking-date" className={labelClass}>Date</label>
                <input
                  id="booking-date"
                  type="date"
                  required
                  min={today}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="start-time" className={labelClass}>Start Time</label>
                  <select
                    id="start-time"
                    value={startHour}
                    onChange={(e) => handleStartChange(e.target.value)}
                    className={inputClass}
                  >
                    {START_HOURS.map((hour) => (
                      <option key={hour} value={hour}>{formatHour(hour)}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="end-time" className={labelClass}>End Time</label>
                  <select
                    id="end-time"
                    value={endHour}
                    onChange={(e) => setEndHour(Number(e.target.value))}
                    className={inputClass}
                  >
                    {endOptions.map((hour) => (
                      <option key={hour} value={hour}>{formatHour(hour)}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="booking-note" className={labelClass}>Special Note (Optional)</label>
                <textarea
                  id="booking-note"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Anything the room owner should know?"
                  className="w-full min-h-20 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 outline-none focus:border-blue-600"
                />
              </div>

              <div className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3">
                <span className="font-medium text-slate-700 dark:text-slate-200">Total Cost</span>
                <strong className="text-lg font-black text-slate-900 dark:text-white">
                  ${totalCost}
                </strong>
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="flex-1 h-11 rounded-xl bg-slate-100 dark:bg-slate-800 font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 h-11 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 disabled:opacity-60"
                >
                  {isSubmitting ? "Booking…" : "Confirm Booking"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
