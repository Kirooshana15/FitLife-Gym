import React from "react";
import Text from "../atoms/Text";

const AboutSection: React.FC = () => (
  <section className="about" id="about">
    <div className="about__bg">
      <div className="about__body">
        <div className="about__text">
          <Text variant="h2" className="about__title">
            <div className="lines">
            <span className="line line-1"></span>
            <span className="line line-2"></span>
            </div>

            <span className="title-text">ABOUT US</span>
        </Text>
          <Text variant="body">
            At PrimeFit Gym, we are committed to helping individuals achieve
            their fitness goals through a balanced approach of strength,
            endurance, and wellness. Our gym is equipped with modern machines,
            expert trainers, and customized workout programs tailored to every
            fitness level. Whether your goal is to build muscle, lose weight,
            or improve overall health, we provide a motivating and supportive
            environment to help you stay consistent and reach your full
            potential.
          </Text>
        </div>
        <div className="about__images">
          <div className="about__img about__img--front"> </div>
          <div className="about__img about__img--back"></div>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
