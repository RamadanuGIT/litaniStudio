import React from "react";
import HeroAbout from "../components/about/Hero";
import Philosopy from "../components/about/Philosopy";
import VisiMisi from "../components/about/VisiMisi";

const About = () => {
  return (
    <>
      <div className="bg-neutral-200">
        <HeroAbout />
        <Philosopy />
        <VisiMisi />
        <div className="h-96 bg-neutral-100 flex flex-col justify-center items-center gap-10 text-center">
          <p className="text-2xl font-bold font-serif text-gray-600">
            Kami siap mewujudkan hari impian Anda.
          </p>
          <button className="rounded-2xl border border-rose text-rose hover:bg-rose hover:text-white font-bold cursor-pointer px-4 py-2">
            Hubungi Kami
          </button>
        </div>
      </div>
    </>
  );
};

export default About;
