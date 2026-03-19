import React from "react";

interface ButtonProps {
  label: string;
  onClick?: () => void;
  variant?: "primary" | "outline";
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  label,
  onClick,
  variant = "primary",
  className = "",
}) => (
  <button
    onClick={onClick}
    className={`btn btn--${variant} ${className}`}
  >
    {label}
  </button>
);

export default Button;
