"use client";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const slides = [
  {
    src: "https://images.unsplash.com/photo-1568667256549-094345857637?q=80&w=1600&auto=format&fit=crop",
    alt: "Students studying at long tables in a university library",
  },
  {
    src: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1600&auto=format&fit=crop",
    alt: "Tall bookshelves and reading desks inside a grand library",
  },
  {
    src: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1600&auto=format&fit=crop",
    alt: "University building where students gather to study",
  },
];

export default function Banner() {
  return (
    <section className="relative w-full min-h-[400px] rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-6 items-center p-6 md:p-10">
      <div className="relative z-10 flex flex-col items-start justify-center gap-4 text-left max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold text-[#9a0002] dark:text-red-300">
          Find Your Perfect
          <br />
          Study Room
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-300 font-medium">
          Browse and book quiet, private study rooms in your library. List your
          own room and earn.
        </p>
        <Link
          href="/rooms"
          className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold shadow-lg shadow-pink-500/25 hover:shadow-pink-500/40 hover:scale-[1.02] active:scale-95 transition-all rounded-xl px-6 py-3"
        >
          Explore Rooms
        </Link>
      </div>

      <div className="w-full min-w-0">
        <Swiper navigation modules={[Navigation]} className="mySwiper">
          {slides.map((slide) => (
            <SwiperSlide key={slide.src}>
              <div className="relative w-full h-[300px] md:h-[380px] rounded-2xl overflow-hidden bg-slate-200">
                <Image
                  src={slide.src}
                  fill
                  priority
                  alt={slide.alt}
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
