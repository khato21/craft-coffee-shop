import Button from "../Button/Button";

import {
  HeroContainer,
  HeroContent,
  HeroImage,
  HeroTitle,
  HeroDescription,
} from "./Hero.styles";

const Hero = () => {
  return (
    <HeroContainer>
      <HeroContent>
        <HeroTitle>Crafted Coffee, Perfected Moments</HeroTitle>

        <HeroDescription>
          Discover handcrafted coffee made from carefully selected beans, brewed
          with passion, and served with love.
        </HeroDescription>

        <Button>Explore Coffees</Button>
      </HeroContent>

      <HeroImage></HeroImage>
    </HeroContainer>
  );
};

export default Hero;
