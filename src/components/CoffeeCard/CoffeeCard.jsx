import { useContext } from "react";
import { useNavigate } from "react-router-dom";

import Button from "../Button/Button";

import { CurrencyContext } from "../../context/CurrencyContext";

import {
  CardContainer,
  CardImage,
  CardContent,
  CoffeeTitle,
  CoffeeCountry,
  CoffeeDescription,
  BottomRow,
  Price,
} from "./CoffeeCard.styles";

const CoffeeCard = ({ coffee, price }) => {
  const navigate = useNavigate();

  const { formatPrice } = useContext(CurrencyContext);

  return (
    <CardContainer>
      <CardImage src={coffee.data.image} alt={coffee.data.title} />

      <CardContent>
        <CoffeeTitle>{coffee.data.title}</CoffeeTitle>

        <CoffeeCountry>{coffee.data.country}</CoffeeCountry>

        <CoffeeDescription>{coffee.data.description}</CoffeeDescription>

        <BottomRow>
          <Price>{formatPrice(price)}</Price>

          <Button onClick={() => navigate(`/coffees/${coffee.id}`)}>
            View Details
          </Button>
        </BottomRow>
      </CardContent>
    </CardContainer>
  );
};

export default CoffeeCard;
