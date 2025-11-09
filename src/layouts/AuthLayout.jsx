import React from "react";
import NavbarComponent from "../components/NavbarComponent";
import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";

const AuthLayout = () => {
  return (
    <>
      <div>
        <NavbarComponent />
        <div>
          <Outlet />
        </div>
        <Footer />
      </div>
    </>
  );
};

export default AuthLayout;
