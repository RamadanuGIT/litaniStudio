import React, { useState } from "react";
import { LuHeart } from "react-icons/lu";
import { Link } from "react-router-dom";

const NavbarComponent = () => {
  const [mobileMode, setMobileMode] = useState(false);
  const navLinks = [
    { name: "Home", link: "/" },
    { name: "About", link: "/about" },
    { name: "Katalog", link: "/katalog" },
    { name: "Contact", link: "/contact" },
  ];

  const handleMobileMode = () => {
    setMobileMode(!mobileMode);
  };

  return (
    <>
      <div className="fixed top-0 z-50 w-full bg-sand shadow-sm shadow-berry/30 backdrop-blur-md">
        <div className="flex items-center justify-between mx-auto py-2 px-8">
          {/* Brand */}
          <h1 className="text-3xl font-serif font-bold text-berry tracking-wide">
            Litani<span className="text-rose">Studio</span>
          </h1>

          {/* Navigation Links */}
          <div className="hidden md:flex gap-8 pt-4 text-stone font-ponnala font-bold text-3xl">
            {navLinks.map((link, index) => (
              <Link
                key={index}
                to={link.link}
                className="hover:text-berry transition-colors duration-300"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Admin Button */}
          <div
            onClick={() => {
              if (window.innerWidth < 768) {
                handleMobileMode();
              }
            }}
            className="flex items-center gap-2 bg-berry text-sand font-medium px-4 py-2 rounded-full hover:bg-rose transition-all duration-300 cursor-pointer"
          >
            <LuHeart className="text-2xl" />
            <button className="hidden md:flex font-serif">Admin</button>
            <button className="flex md:hidden font-sans">Menu</button>
          </div>
        </div>
        {/* Menu mobile */}
        <div className={`${!mobileMode ? "hidden" : "flex"}`}>
          <div className="absolute z-10 md:hidden flex flex-col pl-10 py-2 w-full font-ponnala bg-sands gap-3 font-medium text-stone text-2xl">
            {navLinks.map((link, i) => (
              <div>
                <Link
                  key={i}
                  to={link.link}
                  className="hover:text-berry transition-colors duration-300"
                >
                  {link.name}
                </Link>
              </div>
            ))}
            <Link>Admin</Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default NavbarComponent;
