import React from "react";
import Hero from "../components/home/Hero";
import WhyOur from "../components/home/WhyOur";
import Galery from "../components/home/Galery";
import Footer from "../components/Footer";

const HomePages = () => {
  return (
    <>
      <div>
        <Hero />
        <WhyOur />
        <Galery />
      </div>
    </>
  );
};

export default HomePages;
