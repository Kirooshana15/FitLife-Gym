import React, { type JSX } from "react";

interface TextProps {
  children: React.ReactNode;
  variant?: "h1" | "h2" | "h3" | "body" | "subtitle";
  highlight?: boolean;
  className?: string;
}

const Text: React.FC<TextProps> = ({
  children,
  variant = "body",
  highlight = false,
  className = "",
}) => {
  const Tag = (
    variant === "h1" ? "h1" :
    variant === "h2" ? "h2" :
    variant === "h3" ? "h3" : "p"
  ) as keyof JSX.IntrinsicElements;

  return (
    <Tag className={`text text--${variant} ${highlight ? "text--highlight" : ""} ${className}`}>
      {children}
    </Tag>
  );
};

export default Text;
