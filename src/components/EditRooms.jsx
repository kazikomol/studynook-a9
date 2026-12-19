"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FaEdit } from "react-icons/fa";
import { AMENITY_OPTIONS } from "@/lib/rooms/data";

export default function EditRooms({ room = {}, token }) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    roomName: room?.roomName || "",
    description: room?.description || "",
    image: room?.image || "",
    floor: room?.floor || "",
    capacity: room?.capacity ?? "",
    hourlyRate: room?.hourlyRate ?? "",
  });
  const [selectedAmenities, setSelectedAmenities] = useState(room?.amenities || []);

  const openEditor = () => {
    setFormData({
      roomName: room?.roomName || "",
      description: room?.description || "",
      image: room?.image || "",
      floor: room?.floor || "",
      capacity: room?.capacity ?? "",
      hourlyRate: room?.hourlyRate ?? "",
    });
    setSelectedAmenities(room?.amenities || []);
    setIsOpen(true);
  };

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const toggleAmenity = (amenity, checked) =>
    setSelectedAmenities((prev) =>
      checked ? [...prev, amenity] : prev.filter((item) => item !== amenity)
    );

  const handleUpdateRoom = async (e) => {
    e.preventDefault();
    if (!room?._id) return;
    setIsLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/rooms/${room._id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          roomName: formData.roomName.trim(),
          description: formData.description.trim(),
          image: formData.image.trim(),
          floor: formData.floor.trim(),
          capacity: Number(formData.capacity),
          hourlyRate: Number(formData.hourlyRate),
          amenities: selectedAmenities,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data?.message || "Failed to update room.");
        return;
      }
      toast.success("Room updated successfully");
      setIsOpen(false);
      router.refresh();
    } catch {
      toast.error("Failed to update room.");
    } finally {
      setIsLoading(false);
    }
  };

  const inputClass =
    "w-full h-11 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 outline-none focus:border-blue-600";
  const labelClass = "block text-sm font-bold text-slate-700 dark:text-slate-200 mb-1";

  return (
    <>
      <button
        type="button"
        onClick={openEditor}
        className="w-full rounded-xl bg-white dark:bg-slate-800 px-4 py-2.5 font-semibold text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-center gap-2"
      >
        <FaEdit /> Edit
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6" role="dialog" aria-modal="true">
          <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 p-6 shadow-2xl max-h-full overflow-y-auto">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Edit Room Details</h2>
            <p className="mt-1 text-sm text-slate-500">Update the details below to save changes to this room.</p>

            <form onSubmit={handleUpdateRoom} className="mt-5 space-y-4">
              <div>
                <label htmlFor="edit-roomName" className={labelClass}>Room Name</label>
                <input id="edit-roomName" name="roomName" required value={formData.roomName} onChange={handleChange} className={inputClass} />
              </div>
              <div>
                <label htmlFor="edit-description" className={labelClass}>Description</label>
                <textarea id="edit-description" name="description" required value={formData.description} onChange={handleChange} className="w-full min-h-24 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 outline-none focus:border-blue-600" />
              </div>
              <div>
                <label htmlFor="edit-image" className={labelClass}>Image URL</label>
                <input id="edit-image" name="image" type="url" required value={formData.image} onChange={handleChange} placeholder="https://example.com/room-image.jpg" className={inputClass} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="edit-floor" className={labelClass}>Floor</label>
                  <input id="edit-floor" name="floor" required value={formData.floor} onChange={handleChange} placeholder="e.g. 3rd Floor" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="edit-capacity" className={labelClass}>Capacity</label>
                  <input id="edit-capacity" name="capacity" type="number" min="1" required value={formData.capacity} onChange={handleChange} className={inputClass} />
                </div>
              </div>
              <div>
                <label htmlFor="edit-hourlyRate" className={labelClass}>Hourly Rate ($)</label>
                <input id="edit-hourlyRate" name="hourlyRate" type="number" min="0" step="0.01" required value={formData.hourlyRate} onChange={handleChange} className={inputClass} />
              </div>
              <fieldset>
                <legend className={labelClass}>Amenities</legend>
                <div className="grid grid-cols-2 gap-2">
                  {AMENITY_OPTIONS.map((amenity) => (
                    <label key={amenity} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedAmenities.includes(amenity)}
                        onChange={(e) => toggleAmenity(amenity, e.target.checked)}
                        className="w-4 h-4 accent-blue-600"
                      />
                      {amenity}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="flex gap-2 pt-1">
                <button type="button" onClick={() => setIsOpen(false)} className="flex-1 h-11 rounded-xl bg-slate-100 dark:bg-slate-800 font-semibold text-slate-700 dark:text-slate-200">
                  Cancel
                </button>
                <button type="submit" disabled={isLoading} className="flex-1 h-11 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 disabled:opacity-60">
                  {isLoading ? "Saving…" : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
