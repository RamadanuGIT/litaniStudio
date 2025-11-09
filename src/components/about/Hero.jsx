import { useEffect } from "react";

const HeroAbout = () => {
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY * 0.3;
      document.documentElement.style.setProperty("--scroll", `${scrollY}px`);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Background Video Parallax */}
      <div className="relative h-[70vh] flex items-center justify-center text-center overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover will-change-transform"
          src="/hero.mp4"
          autoPlay
          loop
          muted
          playsInline
          style={{
            transform: `translateY(calc(var(--scroll) * 0.5))`,
            transition: "transform 0.1s linear",
          }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />

        {/* Content */}
        <div className="relative z-10 text-white px-4 pt-10">
          <h1 className="text-6xl font-ponnala mb-4">
            Cinta dalam Setiap Detail
          </h1>
          <p className="text-lg text-gray-200 font-medium max-w-2xl mx-auto mb-6">
            LitaniStudio hadir untuk mewujudkan momen sakral Anda menjadi kisah
            yang tak terlupakan.
          </p>
        </div>
      </div>

      {/* Out story */}
      <div className="h-2/5 py-20 px-6 bg-linear-to-b from-white to-neutral-200 text-center flex flex-col items-center">
        <h2 className="font-ponnala text-5xl text-berry font-bold mb-10">
          Our Story
        </h2>
        <p className="font-medium text-center max-w-3xl text-gray-500 text-2xl">
          Berawal dari kecintaan kami terhadap seni dekorasi dan kebahagiaan
          setiap pasangan, LitaniStudio berdiri sejak .... di Aceh Tamiang. Kami
          percaya setiap pernikahan adalah karya seni yang unik dan layak
          mendapatkan perhatian penuh.
        </p>
      </div>
    </>
  );
};

export default HeroAbout;
