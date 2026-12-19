import React from "react";
import Link from "next/link";
import RoomCard from "./RoomCard";
import { featuredRooms } from "@/lib/rooms/data";

export default async function FeaturedRoom() {
  const rooms = await featuredRooms();
  return (
    <section className="container mx-auto px-4 py-10">
      <h2 className="text-3xl md:text-4xl text-center font-bold text-slate-900 dark:text-white">
        Available Study Rooms
      </h2>
      <p className="text-center text-slate-600 dark:text-slate-300 mt-2">
        The latest rooms listed by students and library users.
      </p>
      {rooms.length === 0 ? (
        <div className="max-w-xl mx-auto mt-8 text-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8">
          <p className="text-slate-600 dark:text-slate-300 font-medium">
            No rooms are available yet. Be the first to list a study room.
          </p>
          <Link
            href="/add-room"
            className="inline-block mt-4 bg-blue-600 text-white font-semibold rounded-xl px-5 py-2.5 hover:bg-blue-700"
          >
            Add Room
          </Link>
        </div>
      ) : (
        <div className="max-w-7xl py-8 mx-auto grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 items-stretch">
          {rooms.map((room) => (
            <RoomCard key={room._id} room={room} />
          ))}
        </div>
      )}
    </section>
  );
}
