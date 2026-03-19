import React from "react";
import HeroContent from "../molecules/HeroContent";

const HeroSection: React.FC = () => (
  <section className="hero" id="home">
    <div className="hero__bg">
      <HeroContent />
    </div>
  </section>
);

export default HeroSection;
