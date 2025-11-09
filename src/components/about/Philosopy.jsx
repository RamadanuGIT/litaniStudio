import React, { useState } from "react";
import { IoIosArrowUp } from "react-icons/io";

const PhilosopyAbout = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const philosophy = [
    {
      head: "📸 LitaniStudio — Mengabadikan rasa, bukan hanya rupa.",
      value:
        "Di setiap senyum dan tatapan, ada cerita yang tak terucap. Kami percaya bahwa fotografi bukan sekadar gambar, melainkan bahasa cinta yang abadi. Setiap bidikan kami mengandung emosi dan kehangatan yang akan selalu hidup dalam ingatan.",
    },
    {
      head: "💍 Keindahan dalam kesederhanaan.",
      value:
        "Kami percaya setiap momen indah tidak perlu dibuat-buat. Sentuhan cahaya alami, gerak spontan, dan tawa yang tulus adalah inti dari setiap karya kami.",
    },
    {
      head: "🌿 Setiap kisah cinta adalah karya seni.",
      value:
        "Setiap pasangan memiliki cerita unik. Kami berusaha memahami, bukan hanya merekam. Karena bagi kami, cinta pantas untuk diabadikan dengan sepenuh hati.",
    },
  ];

  const toggleIndex = (i) => {
    setActiveIndex(activeIndex === i ? null : i);
  };
  return (
    <div>
      {/* Our Philosophy */}
      <div className="py-20 px-6 bg-linear-to-b from-white to-neutral-100 text-center">
        <h2 className="font-ponnala text-5xl text-berry font-bold mb-10">
          Our Philosophy
        </h2>

        <div className="flex flex-col items-center gap-4 max-w-3xl mx-auto">
          {philosophy.map((item, i) => (
            <div
              key={i}
              className="w-full bg-white rounded-2xl shadow-md overflow-hidden transition-all"
            >
              <button
                onClick={() => toggleIndex(i)}
                className="w-full flex justify-between items-center p-5 text-left hover:bg-rose-50 transition-all"
              >
                <h4 className="text-lg font-semibold text-gray-700">
                  {item.head}
                </h4>
                <IoIosArrowUp
                  className={`text-2xl text-berry transition-transform duration-300 ${
                    activeIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`transition-all duration-500 overflow-hidden ${
                  activeIndex === i ? "max-h-40 p-5" : "max-h-0 p-0"
                }`}
              >
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PhilosopyAbout;
