import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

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
  TopBar,
  BackLink,
} from "./IngredientDetailsCard.styles";

const IngredientDetailsCard = ({ ingredient, onAdd }) => {
  const navigate = useNavigate();
  const { formatPrice } = useContext(CurrencyContext);

  const image =
    ingredientImages[ingredient.data.name] ||
    "https://images.pexels.com/photos/9892391/pexels-photo-9892391.jpeg";

  return (
    <PageContainer>
      <TopBar>
        <BackLink to="/ingredients">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to Ingredients
        </BackLink>
      </TopBar>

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

          {/* Ingredients are sold with a coffee, so the main way back is to coffees */}
          <Button onClick={() => navigate("/coffees")}>Back to Coffees</Button>
        </ButtonsGroup>
      </BottomRow>
    </PageContainer>
  );
};

export default IngredientDetailsCard;
