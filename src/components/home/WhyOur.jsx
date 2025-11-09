import React from "react";
import { LuCamera, LuHeart } from "react-icons/lu";
import { RiSparkling2Line } from "react-icons/ri";
import { IoTimeOutline } from "react-icons/io5";

const WhyOur = () => {
  const card = [
    {
      title: "Sentuhan pribadi",
      value:
        "Setiap moment diabadikan dengan pendekatan personal yang memahami cerita unik anda",
      icon: LuHeart,
    },
    {
      title: "Kualitas Tanpa Kompromi",
      value:
        "Menggunakan peralatan terdepan dan teknik fotografi profesional untuk hasil terbaik",
      icon: LuCamera,
    },
    {
      title: "Pengalaman Berkesan",
      value:
        "Menciptakan pengalaman yang nyaman dan menyenangkan selama proses pemotretan",
      icon: RiSparkling2Line,
    },
    {
      title: "Tepat Waktu",
      value:
        "Komitmen untuk selalu hadir tepat waktu dan menyelesaikan proyek sesuai jadwal",
      icon: IoTimeOutline,
    },
  ];

  return (
    <>
      <div className="md:h-1/2 py-10 bg-neutral-100 flex flex-col justify-center items-center gap-10">
        <div className="flex flex-col gap-5 text-center">
          <h1 className="text-4xl font-bold font-serif text-berry">
            Mengapa Memilih Kami?
          </h1>
          <p className="font-medium text-gray-500">
            Keunggulan yang membuat LitaniStudio menjadi pilihan terbaik untuk
            moment spesial anda
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-center">
          {card.map((c, i) => {
            const Icon = c.icon;
            return (
              <div
                key={i}
                className="w-72 p-6 rounded-2xl flex flex-col items-center text-center"
              >
                <Icon className="text-5xl text-rose-300 mb-4 bg-rose-100/80 p-2 rounded-full" />{" "}
                {/* render icon */}
                <h2 className="text-lg font-semibold text-charcoal">
                  {c.title}
                </h2>
                <p className="text-gray-600 text-sm mt-2">{c.value}</p>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default WhyOur;
