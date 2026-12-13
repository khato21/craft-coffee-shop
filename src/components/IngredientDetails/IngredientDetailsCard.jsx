import { useContext } from "react";

import Button from "../Button/Button";
import { CurrencyContext } from "../../context/CurrencyContext";
import ingredientImages from "../../utils/ingredientImages";

import {
  PageContainer,
  IngredientName,
  Content,
  IngredientImage,
  Info,
  Label,
  Price,
  BottomRow,
  ButtonsGroup,
} from "./IngredientDetailsCard.styles";

const IngredientDetailsCard = ({ ingredient, onAdd, onBack }) => {
  const { formatPrice } = useContext(CurrencyContext);

  const image =
    ingredientImages[ingredient.data.name] ||
    "https://images.pexels.com/photos/9892391/pexels-photo-9892391.jpeg";

  return (
    <PageContainer>
      <IngredientName>{ingredient.data.name}</IngredientName>

      <Content>
        <IngredientImage src={image} alt={ingredient.data.name} />

        <Info>
          <Label>
            <strong>Description:</strong> {ingredient.data.description}
          </Label>

          <Label>
            <strong>Strength:</strong> {ingredient.data.strength}
          </Label>

          <Label>
            <strong>Flavor:</strong> {ingredient.data.flavor}
          </Label>
        </Info>
      </Content>

      <BottomRow>
        <Price>{formatPrice(ingredient.data.price)}</Price>

        <ButtonsGroup>
          <Button onClick={onAdd}>Add</Button>

          <Button onClick={onBack}>Back to Ingredients</Button>
        </ButtonsGroup>
      </BottomRow>
    </PageContainer>
  );
};

export default IngredientDetailsCard;
