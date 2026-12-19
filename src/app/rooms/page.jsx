import React, { Suspense } from "react";
import RoomCard from "@/components/RoomCard";
import SearchBar from "@/components/SearchBar";
import { allRooms } from "@/lib/rooms/data";

export const metadata = { title: "StudyNook – Available Rooms" };

export default async function AllRoomsPage({ searchParams }) {
  const sParams = await searchParams;
  const rooms = await allRooms({
    searchTerm: sParams?.searchTerm || "",
    amenities: sParams?.amenities || "",
    maxRate: sParams?.maxRate || "",
  });

  return (
    <section className="relative min-h-screen px-4 sm:px-6 py-14 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="font-black leading-tight text-4xl sm:text-5xl text-slate-900 dark:text-white">
          All Study Rooms
        </h1>
        <p className="mt-2 text-sm leading-7 sm:text-base text-slate-600 dark:text-slate-300">
          Browse the full catalog. Filter by amenity, price, or search by name.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        <div className="lg:col-span-1 lg:sticky lg:top-6">
          <Suspense fallback={<div className="h-64 rounded-2xl bg-white/60 dark:bg-slate-900 animate-pulse" />}>
            <SearchBar />
          </Suspense>
        </div>

        <div className="lg:col-span-3">
          {rooms.length === 0 ? (
            <div className="text-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-12">
              <p className="text-xl font-bold text-slate-800 dark:text-white">No rooms found</p>
              <p className="mt-2 text-slate-500 dark:text-slate-400">
                Try a different search term or clear the filters to see every room.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
              {rooms.map((room) => (
                <RoomCard key={room._id} room={room} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
