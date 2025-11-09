import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const Galery = () => {
  const images = [
    "/wuxga.png",
    "/wuxga1.png",
    "/wuxga2.png",
    "/wuxga3.png",
    "/wuxga4.png",
  ];

  return (
    <div className="relative min-h-screen bg-ivory flex flex-col justify-center items-center gap-8 py-10 overflow-hidden">
      <div className="text-center">
        <h1 className="font-ponnala text-5xl font-bold text-berry">
          Galery Photo
        </h1>
        <p className="font-medium font-serif text-graysoft">
          Moment-moment indah yang telah kami abadikan
        </p>
      </div>

      <div className="relative w-full max-w-6xl">
        <Swiper
          modules={[Navigation, Pagination, Autoplay, EffectFade]}
          effect="fade"
          loop={true}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev",
          }}
          style={{
            "--swiper-pagination-color": "#bb869d",
            "--swiper-pagination-bullet-inactive-color": "#d8bfd8",
            "--swiper-pagination-bullet-inactive-opacity": "0.6",
          }}
          className="rounded-3xl shadow-lg"
        >
          {images.map((src, index) => (
            <SwiperSlide key={index}>
              <div className="relative">
                <img
                  src={src}
                  alt={`Galery ${index + 1}`}
                  className="w-full h-[500px] object-cover rounded-3xl transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 rounded-3xl"></div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Tombol Kiri */}
        <button className="custom-prev absolute top-1/2 -left-8 transform -translate-y-1/2 bg-white/70 hover:bg-mauve text-mauve hover:text-white p-3 rounded-full shadow-md transition z-10">
          <IoChevronBack className="text-2xl" />
        </button>

        {/* Tombol Kanan */}
        <button className="custom-next absolute top-1/2 -right-8 transform -translate-y-1/2 bg-white/70 hover:bg-mauve text-mauve hover:text-white p-3 rounded-full shadow-md transition z-10">
          <IoChevronForward className="text-2xl" />
        </button>
      </div>

      <button className="border-2 border-mauve px-6 py-2 rounded-full text-rose hover:bg-rose hover:text-white transition">
        View Full Portfolio
      </button>
    </div>
  );
};

export default Galery;
