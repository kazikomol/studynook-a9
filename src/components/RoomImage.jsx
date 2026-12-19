"use client";
import React, { useState } from "react";
import Image from "next/image";

export const FALLBACK_ROOM_IMAGE =
  "https://images.unsplash.com/photo-1568667256549-094345857637?q=80&w=1200&auto=format&fit=crop";

export default function RoomImage({ src, alt, className = "object-cover", sizes }) {
  const [imgSrc, setImgSrc] = useState(src || FALLBACK_ROOM_IMAGE);
  return (
    <Image
      src={imgSrc}
      alt={alt || "Study room"}
      fill
      unoptimized
      sizes={sizes}
      className={className}
      onError={() => {
        if (imgSrc !== FALLBACK_ROOM_IMAGE) setImgSrc(FALLBACK_ROOM_IMAGE);
      }}
    />
  );
}
