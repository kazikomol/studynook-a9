"use client";
import { Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { AMENITY_OPTIONS } from "@/lib/rooms/data";

export default function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("searchTerm") || "");
  const [selected, setSelected] = useState(
    (searchParams.get("amenities") || "").split(",").filter(Boolean)
  );
  const [maxRate, setMaxRate] = useState(searchParams.get("maxRate") || "");

  const toggleAmenity = (amenity, checked) =>
    setSelected((prev) =>
      checked ? [...prev, amenity] : prev.filter((item) => item !== amenity)
    );

  const applyFilters = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search.trim()) params.set("searchTerm", search.trim());
    if (selected.length) params.set("amenities", selected.join(","));
    if (maxRate) params.set("maxRate", maxRate);
    const query = params.toString();
    router.push(`/rooms${query ? `?${query}` : ""}`);
  };

  const clearFilters = () => {
    setSearch("");
    setSelected([]);
    setMaxRate("");
    router.push("/rooms");
  };

  return (
    <form
      onSubmit={applyFilters}
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm p-5 space-y-5 w-full"
    >
      <div>
        <label htmlFor="room-search" className="text-sm font-bold text-slate-700 dark:text-slate-200">
          Search by room name
        </label>
        <div className="mt-2 flex items-center border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden focus-within:ring-4 focus-within:ring-blue-600/10 focus-within:border-blue-600">
          <Search className="w-5 h-5 ml-3 text-slate-400 shrink-0" />
          <input
            id="room-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            placeholder="Search rooms..."
            className="w-full min-w-0 h-12 px-3 outline-none bg-transparent text-slate-700 dark:text-slate-100 placeholder:text-slate-400"
          />
        </div>
      </div>

      <fieldset>
        <legend className="text-sm font-bold text-slate-700 dark:text-slate-200">Amenities</legend>
        <div className="mt-2 space-y-2">
          {AMENITY_OPTIONS.map((amenity) => (
            <label
              key={amenity}
              className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selected.includes(amenity)}
                onChange={(e) => toggleAmenity(amenity, e.target.checked)}
                className="w-4 h-4 accent-blue-600"
              />
              {amenity}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="max-rate" className="text-sm font-bold text-slate-700 dark:text-slate-200">
          Max hourly rate ($)
        </label>
        <input
          id="max-rate"
          type="number"
          min="0"
          step="0.01"
          value={maxRate}
          onChange={(e) => setMaxRate(e.target.value)}
          placeholder="e.g. 10"
          className="mt-2 w-full h-12 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-700 dark:text-slate-100 outline-none focus:border-blue-600"
        />
      </div>

      <div className="flex gap-2">
        <button
          type="submit"
          className="flex-1 h-11 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700"
        >
          Apply Filters
        </button>
        <button
          type="button"
          onClick={clearFilters}
          className="h-11 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold hover:bg-slate-200 dark:hover:bg-slate-700"
        >
          Clear
        </button>
      </div>
    </form>
  );
}
