import React from "react";
import Text from "../atoms/Text";

interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
}

const services: Service[] = [
  {
    id: "cardio",
    title: "Cardio",
    description:
      "Cardio training at our gym is designed to improve heart health and boost stamina. We offer a variety of workouts that help you burn calories and stay active. Our sessions are engaging, energetic, and suitable for all fitness levels. Enjoy a healthier lifestyle while keeping your body moving.",
    image: "/cardio1.jpg",
  },
  {
    id: "yoga",
    title: "Yoga",
    description:
      "Yoga classes help you relax your mind while strengthening your body. Our sessions improve flexibility, balance, and breathing control. It is suitable for all levels and helps reduce stress in daily life. Feel calm, focused, and refreshed after every session.",
    image: "/Yoga.jpg",
  },
  {
    id: "workout",
    title: "Workout",
    description:
      "Our strength training programs help you build muscle and improve overall body strength. We use modern equipment and guided workouts to ensure safe and effective training. Whether you are a beginner or experienced, our trainers support your progress. Stay consistent and achieve your fitness goals.",
    image: "/workout.jpg",
  },
  {
    id: "diet",
    title: "Diet Plans",
    description:
      "Our diet plans are created to support your fitness journey and overall health. We focus on balanced nutrition that helps you gain energy and maintain a healthy body. Each plan is simple, practical, and easy to follow in daily life. Eat smart and achieve better results with proper guidance.",
    image: "/dieat.png",
  },
];

const ServicesSection: React.FC = () => (
  <section className="services" id="services">
    <div className="services__bg">

      {/* ── Page Title ─────────────────────── */}
      <div className="services__header">
        <Text variant="h2" className="services__title">
          <div className="lines">
            <span className="line line-1"></span>
            <span className="line line-2"></span>
          </div>
          <span className="title-text">OUR SERVICES</span>
        </Text>
      </div>

      {/* ── Cards Grid ─────────────────────── */}
      <div className="services__grid">
        {services.map((svc) => (
          <div key={svc.id} className="service-card" id={`service-${svc.id}`}>
            {/* image */}
            <div
              className="service-card__img"
              style={{ backgroundImage: `url('${svc.image}')` }}
            >
            </div>

            {/* content */}
            <div className="service-card__body">
              <h3 className="service-card__title">{svc.title}</h3>
              <p className="service-card__desc">{svc.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
