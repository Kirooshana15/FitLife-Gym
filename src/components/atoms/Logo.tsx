import React from "react";
import { Link } from "react-router-dom";

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className = "" }) => (
  <Link to="/" className={`logo ${className}`} style={{ textDecoration: 'none' }}>
    <img src="/logo.png" alt="FitLife Gym Logo" className="logo__img" />
    <span className="logo__text-wrapper">
      <span className="logo__fit">FIT</span>
      <span className="logo__life">LIFE GYM</span>
    </span>
  </Link>
);

export default Logo;
