import React from "react";
import Text from "../atoms/Text";

const HeroContent: React.FC = () => (
  <div className="hero-content">
    <Text variant="h1">
      <span className="text--small">Transform</span>
      <span style={{ fontSize: "1em" }}>Your </span>
      <span className="text--big">
        <span className="text--highlight">Body</span> & Mind
      </span>
    </Text>
    <Text variant="subtitle">Be Strong with a professional</Text>
  </div>
);

export default HeroContent;
