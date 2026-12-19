import React from "react";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { FaSnowflake, FaVolumeMute, FaWifi } from "react-icons/fa";
import { FiClock, FiLayers, FiUsers } from "react-icons/fi";
import { BsProjector } from "react-icons/bs";
import { Monitor, PlugZap } from "lucide-react";
import DelelteRooms from "@/components/DelelteRooms";
import EditRooms from "@/components/EditRooms";
import BookingButton from "@/components/EnrollmentButton";
import RoomImage from "@/components/RoomImage";
import { auth } from "@/lib/auth";
import { roomById } from "@/lib/rooms/data";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const room = await roomById(id);
  return { title: room?.roomName ? `StudyNook – ${room.roomName}` : "StudyNook – Room Details" };
}

const amenityIcons = {
  Whiteboard: <Monitor className="w-5 h-5" />,
  Projector: <BsProjector />,
  "Wi-Fi": <FaWifi />,
  "Power Outlets": <PlugZap className="w-5 h-5" />,
  "Quiet Zone": <FaVolumeMute />,
  "Air Conditioning": <FaSnowflake />,
};

export default async function RoomDetailsPage({ params }) {
  const { id } = await params;
  const room = await roomById(id);
  if (!room) notFound();

  const reqHeaders = await headers();
  const session = await auth.api.getSession({ headers: reqHeaders }).catch(() => null);
  let token = null;
  if (session) {
    const tokenResult = await auth.api.getToken({ headers: reqHeaders }).catch(() => null);
    token = tokenResult?.token || null;
  }

  const {
    _id,
    roomName,
    bookingCount = 0,
    description,
    image,
    floor,
    capacity,
    hourlyRate,
    ownerEmail,
    amenities = [],
  } = room;

  const isOwner = Boolean(
    session?.user?.email && ownerEmail && session.user.email === ownerEmail
  );

  return (
    <section className="mx-auto my-10 max-w-6xl px-4 sm:px-6 py-10">
      <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-xs font-semibold tracking-wide text-[#8b2619] dark:text-red-300 shadow-sm">
        ROOM DETAILS
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 shadow-sm sm:h-96">
            <RoomImage src={image} alt={roomName || "Study room image"} sizes="(max-width: 1024px) 100vw, 66vw" />
            <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-xl border border-slate-200 bg-white/90 px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm">
              <FiLayers className="text-[#8b2619]" />
              {floor || "Floor N/A"}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
            <h1 className="mb-1 text-3xl font-black leading-tight text-slate-900 dark:text-white sm:text-4xl">
              {roomName}
            </h1>
            <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
              Listed by {ownerEmail || "Unknown"}
            </p>
            <div className="mb-6 flex flex-wrap gap-3">
              <span className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg">
                <FiClock className="text-[#8b2619] dark:text-red-300" />
                Booking Count: {bookingCount}
              </span>
              <span className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg">
                <FiUsers className="text-[#8b2619] dark:text-red-300" />
                {capacity ? `${capacity} people` : "Capacity N/A"}
              </span>
              <span className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg">
                <FiLayers className="text-[#8b2619] dark:text-red-300" />
                {floor || "Floor N/A"}
              </span>
            </div>
            <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[#8b2619] dark:text-red-300">
              About this room
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{description}</p>
          </div>

          {amenities.length > 0 && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
              <div className="mb-4 text-xs font-bold uppercase tracking-wider text-[#8b2619] dark:text-red-300">
                Amenities
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {amenities.map((amenity) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-200"
                  >
                    <span className="text-[#8b2619] dark:text-red-300">
                      {amenityIcons[amenity] ?? "✦"}
                    </span>
                    {amenity}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xl">
            <div className="mb-1 text-xs font-bold uppercase tracking-wider text-[#8b2619] dark:text-red-300">
              Hourly Rate
            </div>
            <div className="mb-6 flex items-end gap-1">
              <span className="text-4xl font-bold text-slate-900 dark:text-white">${hourlyRate}</span>
              <span className="mb-1 text-sm text-slate-500">/ hr</span>
            </div>
            <div className="mb-5 h-px w-full bg-slate-100 dark:bg-slate-800" />
            <BookingButton room={room} />
            {isOwner && (
              <div className="grid grid-cols-2 gap-2 mt-3">
                <EditRooms room={room} token={token} />
                <DelelteRooms roomId={_id} token={token} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
