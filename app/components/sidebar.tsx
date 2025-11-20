
"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Slider() {
  const slides = [
    { id: 1, src: "allnature.png", alt: "Slide 1" },

    { id: 2, src: "organic.png", alt: "Slide 2" },
    { id: 3, src: "allnature.png", alt: "Slide 3" },

    { id: 4, src: "organic.png", alt: "Slide 4" },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto py-10">
      <Swiper
        modules={[Navigation, Pagination]}
        navigation
        pagination={{ clickable: true }}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
        }}
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="flex justify-center items-center bg-gray-100 p-5 mx-auto md:h-52 lg:h-32 h-52 hover:scale-50">
              <img
                src={slide.src}
                alt={slide.alt}
                className=" w-full  object-cover"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
