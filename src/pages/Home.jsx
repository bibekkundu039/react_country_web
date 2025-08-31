import React from "react";
import HeroSection from "../components/UI/HeroSection";
import About from "./About";

const Home = () => {
  return (
    <div className="container">
      <HeroSection />
      <About />
    </div>
  );
};

export default Home;
