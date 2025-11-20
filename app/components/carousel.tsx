"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function InfoBar() {
  const data = [
    {
      img: "/freeshipping.png",
      name: "FREE SHIPPING",
      description: "For all orders over 99$",
    },
    {
      img: "/clock1.png",
      name: "DELIVERY ON TIME",
      description: "If goods have problems",
    },
    {
      img: "/payment.png",
      name: "SECURE PAYMENT",
      description: "100% secure payment",
    },
  ];

  return (
    <div className="flex items-center justify-center w-full bg-[#fff0de]">

      <div className="bg-white shadow-md rounded-xl w-[90%] sm:w-[80%] md:w-[70%] lg:w-[50%] px-4 py-6">
        <Swiper
          modules={[Pagination, Navigation]}
          pagination={{ clickable: true }}
          navigation
          spaceBetween={10}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="!overflow-hidden"
        >
          {data.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="flex flex-col items-center justify-center text-center px-4 py-4 sm:py-6 border-r border-gray-200 last:border-none">
                <div className="h-12 w-12 mb-2">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="h-full w-full object-contain"
                  />
                </div>
                <h3 className="font-semibold text-gray-800 text-sm sm:text-base">
                  {item.name}
                </h3>
                <p className="text-gray-500 text-xs sm:text-sm mt-1">
                  {item.description}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
