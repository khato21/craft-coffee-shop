import Button from "../Button/Button";

import {
  CardContainer,
  CardImage,
  CardContent,
  CoffeeTitle,
  CoffeeCountry,
  CoffeeDescription,
} from "./CoffeeCard.styles";

const CoffeeCard = ({ title, country, description }) => {
  return (
    <CardContainer>
      <CardImage />

      <CardContent>
        <CoffeeTitle>{title}</CoffeeTitle>

        <CoffeeCountry>{country}</CoffeeCountry>

        <CoffeeDescription>{description}</CoffeeDescription>

        <Button>View Details</Button>
      </CardContent>
    </CardContainer>
  );
};

export default CoffeeCard;
