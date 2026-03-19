import React from "react";
import PageLayout from "../components/templates/PageLayout";
import HeroSection from "../components/organisms/HeroSection";
import AboutSection from "../components/organisms/AboutSection";
import ServicesSection from "../components/organisms/ServicesSection";
import ContactSection from "../components/organisms/ContactSection";

const HomePage: React.FC = () => (
  <PageLayout>
    <HeroSection />
    <AboutSection />
    <ServicesSection />
    <ContactSection />
  </PageLayout>
);

export default HomePage;
