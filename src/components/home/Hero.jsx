import React from "react";

const Hero = () => {
  return (
    <>
      <div
        className="relative h-screen bg-cover bg-center bg-fixed flex items-center justify-center text-center"
        style={{
          backgroundImage: "url('hero.jpg')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>

        {/* Content */}
        <div className="relative z-10 text-charcoal px-4">
          <h1 className="text-6xl font-ponnala text-white text-gold mb-4">
            LitaniStudio
          </h1>
          <p className="text-lg text-graysoft font-medium max-w-2xl mx-auto mb-6 text-gray-300">
            Mengabadikan setiap momen indah dalam kisah cinta Anda dengan
            sentuhan artistik dan elegan.
          </p>
          <button className="px-6 py-3 cursor-pointer bg-berry text-white font-semibold rounded-full hover:bg-rose transition-all">
            Lihat Katalog
          </button>
        </div>
      </div>
    </>
  );
};

export default Hero;
