const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const AMENITY_OPTIONS = [
  "Whiteboard",
  "Projector",
  "Wi-Fi",
  "Power Outlets",
  "Quiet Zone",
  "Air Conditioning",
];

export async function allRooms({ searchTerm = "", amenities = "", maxRate = "" } = {}) {
  try {
    const params = new URLSearchParams();
    if (searchTerm) params.set("search", searchTerm);
    if (amenities) params.set("amenities", amenities);
    if (maxRate) params.set("maxRate", maxRate);
    const query = params.toString();
    const res = await fetch(`${API_URL}/api/rooms${query ? `?${query}` : ""}`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    const rooms = await res.json();
    return Array.isArray(rooms) ? rooms : [];
  } catch {
    return [];
  }
}

export async function featuredRooms() {
  try {
    const res = await fetch(`${API_URL}/api/featured`, { cache: "no-store" });
    if (!res.ok) return [];
    const rooms = await res.json();
    return Array.isArray(rooms) ? rooms : [];
  } catch {
    return [];
  }
}

export async function roomById(id) {
  try {
    const res = await fetch(`${API_URL}/api/rooms/${id}`, { cache: "no-store" });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}
