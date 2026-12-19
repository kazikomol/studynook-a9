"use client";
import Link from "next/link";
import React from "react";
import { FiLayers, FiUsers } from "react-icons/fi";
import RoomImage from "./RoomImage";

export default function RoomCard({ room }) {
  const {
    _id,
    roomName,
    description = "",
    image,
    floor,
    capacity,
    hourlyRate,
    amenities = [],
  } = room || {};

  const visibleAmenities = amenities.slice(0, 3);
  const extraCount = amenities.length - visibleAmenities.length;
  const shortDescription =
    description.length > 100 ? `${description.slice(0, 100).trim()}…` : description;

  return (
    <article className="group flex flex-col h-full rounded-2xl border border-[#e2d5c3] dark:border-slate-800 bg-white/90 dark:bg-slate-900 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md overflow-hidden">
      <div className="relative h-44 w-full overflow-hidden bg-[#ebdccb] dark:bg-slate-800 shrink-0">
        <RoomImage
          src={image}
          alt={roomName || "Study room image"}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full bg-[#2b1810]/80 px-3 py-1 text-xs font-medium text-white backdrop-blur-md shadow-sm">
          <FiLayers className="text-[#e2a87a]" />
          {floor || "Floor N/A"}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-1.5 text-base font-bold text-[#2b1810] dark:text-white leading-snug line-clamp-1">
          {roomName}
        </h3>
        <p className="mb-4 text-xs leading-relaxed text-[#6e5849] dark:text-slate-400">
          {shortDescription}
        </p>

        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1.5 text-xs text-[#523d31] dark:text-slate-200 bg-[#f4ebe1] dark:bg-slate-800 px-2.5 py-1 rounded-md">
            <FiUsers className="text-[#8b2619] dark:text-red-300" />
            {capacity ? `${capacity} people` : "Capacity N/A"}
          </span>
          <span className="flex items-center gap-1.5 text-xs text-[#523d31] dark:text-slate-200 bg-[#f4ebe1] dark:bg-slate-800 px-2.5 py-1 rounded-md">
            <FiLayers className="text-[#8b2619] dark:text-red-300" />
            {floor || "Floor N/A"}
          </span>
        </div>

        {amenities.length > 0 && (
          <div className="mb-5 flex flex-wrap gap-1.5">
            {visibleAmenities.map((amenity) => (
              <span
                key={amenity}
                className="rounded-md border border-[#e2d5c3] dark:border-slate-700 bg-[#fcf9f5] dark:bg-slate-800 px-2.5 py-1 text-[10px] font-medium text-[#523d31] dark:text-slate-200"
              >
                {amenity}
              </span>
            ))}
            {extraCount > 0 && (
              <span className="rounded-md border border-[#8b2619]/20 bg-[#8b2619]/5 px-2.5 py-1 text-[10px] font-semibold text-[#8b2619] dark:text-red-300">
                +{extraCount} more
              </span>
            )}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between pt-3 border-t border-[#f0e4d7] dark:border-slate-800">
          <div>
            <span className="text-2xl font-bold text-[#8b2619] dark:text-red-300">
              ${hourlyRate}
            </span>
            <span className="ml-1 text-xs text-[#8c7465] dark:text-slate-400">/hr</span>
          </div>
          <Link
            href={`/rooms/${_id}`}
            className="rounded-xl bg-[#8b2619] px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-[#6e1e13]"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
