import React from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Navbar from "../ui/Navbar";
import Footer from "../ui/Footer";

const AppRouter = () => {
  const location = useLocation();
  const [_, path] = location.pathname.split("/");
  console.log(path);

  return (
    <>
      <div className="min-h-screen bg-[#0B1020]">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="*"
            element={
              <div className="h-screen w-full flex items-center justify-center">
                <p className="text-2xl text-white">
                  {" "}
                  {path} - PAGE NOT FOUND
                </p>
              </div>
            }
          />
        </Routes>
        <Footer />
      </div>
    </>
  );
};

export default AppRouter;
