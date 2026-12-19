"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { DoorOpen } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { AMENITY_OPTIONS } from "@/lib/rooms/data";
import RoomImage from "@/components/RoomImage";

export default function AddRoomPage() {
  const router = useRouter();
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [imageUrl, setImageUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const toggleAmenity = (amenity, checked) =>
    setSelectedAmenities((prev) =>
      checked ? [...prev, amenity] : prev.filter((item) => item !== amenity)
    );

  const handleAddRoom = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const formData = new FormData(e.currentTarget);
      const roomData = {
        roomName: String(formData.get("roomName") || "").trim(),
        description: String(formData.get("description") || "").trim(),
        image: String(formData.get("image") || "").trim(),
        floor: String(formData.get("floor") || "").trim(),
        capacity: Number(formData.get("capacity")),
        hourlyRate: Number(formData.get("hourlyRate")),
        amenities: selectedAmenities,
      };
      const { data: tokenData } = await authClient.token();
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/rooms`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${tokenData?.token}`,
        },
        body: JSON.stringify(roomData),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data?.message || "Failed to add room.");
        return;
      }
      toast.success("Room added successfully");
      router.push("/my-listings");
      router.refresh();
    } catch {
      toast.error("Failed to add room.");
    } finally {
      setIsLoading(false);
    }
  };

  const inputClass =
    "w-full h-12 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 outline-none focus:border-blue-600";
  const labelClass = "block text-sm font-bold text-slate-700 dark:text-slate-200 mb-1.5";

  return (
    <section className="max-w-4xl mx-auto px-4 py-14">
      <div className="bg-white dark:bg-slate-900 p-8 md:p-12 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-xl">
        <div className="text-center mb-10">
          <div className="mx-auto w-16 h-16 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-600 mb-4">
            <DoorOpen className="w-8 h-8" />
          </div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white">Add Room</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium mt-2">
            List a study room for other students to book.
          </p>
        </div>

        <form onSubmit={handleAddRoom} className="space-y-6">
          <div>
            <label htmlFor="roomName" className={labelClass}>Room Name *</label>
            <input id="roomName" name="roomName" required placeholder="e.g. Quiet Study Room A" className={inputClass} />
          </div>

          <div>
            <label htmlFor="description" className={labelClass}>Description *</label>
            <textarea
              id="description"
              name="description"
              required
              placeholder="Describe the room layout, environment, and ideal use cases..."
              className="w-full min-h-28 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 outline-none focus:border-blue-600"
            />
          </div>

          <div>
            <label htmlFor="image" className={labelClass}>Image URL *</label>
            <input
              id="image"
              name="image"
              type="url"
              required
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://example.com/room-image.jpg"
              className={inputClass}
            />
            {imageUrl && (
              <div className="relative mt-3 h-48 w-full overflow-hidden rounded-2xl border border-dashed border-slate-300 dark:border-slate-700">
                <RoomImage src={imageUrl} alt="Room image preview" sizes="(max-width: 768px) 100vw, 700px" />
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label htmlFor="floor" className={labelClass}>Floor *</label>
              <input id="floor" name="floor" required placeholder="e.g. 3rd Floor" className={inputClass} />
            </div>
            <div>
              <label htmlFor="capacity" className={labelClass}>Capacity *</label>
              <input id="capacity" name="capacity" type="number" min="1" required placeholder="e.g. 4" className={inputClass} />
            </div>
            <div>
              <label htmlFor="hourlyRate" className={labelClass}>Hourly Rate ($) *</label>
              <input id="hourlyRate" name="hourlyRate" type="number" min="0" step="0.01" required placeholder="e.g. 5" className={inputClass} />
            </div>
          </div>

          <fieldset>
            <legend className={labelClass}>Amenities</legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {AMENITY_OPTIONS.map((amenity) => {
                const isSelected = selectedAmenities.includes(amenity);
                return (
                  <label
                    key={amenity}
                    className={`flex items-center gap-3 p-4 border-2 rounded-2xl cursor-pointer select-none ${
                      isSelected
                        ? "border-blue-600 bg-blue-50 dark:bg-blue-950 font-bold text-blue-900 dark:text-blue-100"
                        : "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={(e) => toggleAmenity(amenity, e.target.checked)}
                      className="w-5 h-5 accent-blue-600"
                    />
                    <span className="text-sm font-semibold">{amenity}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => router.push("/rooms")}
              className="flex-1 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-[2] h-12 rounded-xl bg-blue-600 text-white font-black hover:bg-blue-700 disabled:opacity-60"
            >
              {isLoading ? "Adding…" : "Add Room"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
