import React from "react";

const VisiMisi = () => {
  return (
    <div>
      {/* VIsi & Misi */}
      <div className="h-3/4 py-20 px-6 bg-linear-to-b from-white to-neutral-200 text-center flex flex-col items-center mb-8">
        <h2 className="font-ponnala text-5xl text-berry font-bold mb-10">
          Our Vision & Mision
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 h-72 md:w-6xl text-gray-500">
          <div className="p-5 shadow-2xl flex flex-col justify-evenly rounded-2xl">
            <h4 className="text-2xl font-bold">Visi</h4>
            <p>
              Menjadi penyedia layanan pernikahan terbaik yang memadukan
              estetika, ketepatan, dan ketulusan.
            </p>
          </div>
          <div className="p-5 shadow-2xl flex flex-col justify-evenly rounded-2xl">
            <h4 className="text-2xl font-bold">Misi</h4>
            <ul className="list-disc text-start pl-10">
              <li>Menciptakan konsep unik sesuai karakter pasangan.</li>
              <li>
                Memberikan layanan profesional dari awal hingga akhir acara.
              </li>
              <li>Mengabadikan keindahan setiap detail.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisiMisi;
