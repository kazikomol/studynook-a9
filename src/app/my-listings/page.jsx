import React from "react";
import Link from "next/link";
import { headers } from "next/headers";
import RoomCard from "@/components/RoomCard";
import EditRooms from "@/components/EditRooms";
import DelelteRooms from "@/components/DelelteRooms";
import { auth } from "@/lib/auth";

export const metadata = { title: "StudyNook – My Listings" };

async function fetchMyListings(token) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/my-listings`, {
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

export default async function MyListingsPage() {
  const headerList = await headers();
  const tokenResult = await auth.api.getToken({ headers: headerList }).catch(() => null);
  const token = tokenResult?.token || null;
  const rooms = token ? await fetchMyListings(token) : [];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">My Listings</h1>
          <p className="text-slate-600 dark:text-slate-300 mt-1">
            Rooms you have listed for other students to book.
          </p>
        </div>
        <Link
          href="/add-room"
          className="bg-blue-600 text-white font-semibold rounded-xl px-5 py-2.5 hover:bg-blue-700"
        >
          Add Room
        </Link>
      </div>

      {rooms.length === 0 ? (
        <div className="p-12 text-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
          <p className="mb-4 text-slate-600 dark:text-slate-300 font-medium text-lg">
            You have not listed any rooms yet.
          </p>
          <Link
            href="/add-room"
            className="inline-block bg-blue-600 text-white font-semibold rounded-xl px-5 py-2.5 hover:bg-blue-700"
          >
            Add Room
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {rooms.map((room) => (
            <div key={room._id} className="flex flex-col gap-2">
              <RoomCard room={room} />
              <div className="grid grid-cols-2 gap-2">
                <EditRooms room={room} token={token} />
                <DelelteRooms roomId={room._id} token={token} />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
