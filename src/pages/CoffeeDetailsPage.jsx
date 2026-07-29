import { useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Button from "../components/Button/Button";
import NotFoundMessage from "../components/NotFoundMessage/NotFoundMessage";

import { CoffeeContext } from "../context/CoffeeContext";
import { IngredientContext } from "../context/IngredientContext";
import { CoffeeShopContext } from "../context/CoffeeShopContext";
import { CurrencyContext } from "../context/CurrencyContext";

import {
  PageContainer,
  Content,
  CoffeeImage,
  Info,
  CoffeeTitle,
  Text,
  IngredientsTitle,
  IngredientsList,
  BottomSection,
  Price,
  ButtonsGroup,
} from "../components/CoffeeDetails/CoffeeDetails.styles";

const CoffeeDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    coffees,
    loading: coffeeLoading,
    fetchCoffees,
  } = useContext(CoffeeContext);

  const {
    ingredients,
    loading: ingredientLoading,
    fetchIngredients,
  } = useContext(IngredientContext);

  const { buyCoffee, calculateCoffeePrice } = useContext(CoffeeShopContext);

  const { formatPrice } = useContext(CurrencyContext);

  useEffect(() => {
    if (coffees.length === 0) {
      fetchCoffees();
    }

    if (ingredients.length === 0) {
      fetchIngredients();
    }
  }, [coffees.length, ingredients.length, fetchCoffees, fetchIngredients]);

  if (coffeeLoading || ingredientLoading) {
    return <h2>Loading...</h2>;
  }

  const coffee = coffees.find((item) => item.id === id);

  if (!coffee) {
    return (
      <NotFoundMessage
        title="This coffee doesn't exist.."
        buttonText="Back to Coffees"
        onBack={() => navigate("/coffees")}
      />
    );
  }

  const coffeeIngredients = Array.isArray(coffee.data.ingredients)
    ? ingredients.filter((ingredient) =>
        coffee.data.ingredients.includes(ingredient.id),
      )
    : [];

  const coffeePrice = calculateCoffeePrice(coffeeIngredients);

  return (
    <PageContainer>
      <Content>
        <CoffeeImage src={coffee.data.image} alt={coffee.data.title} />

        <Info>
          <CoffeeTitle>{coffee.data.title}</CoffeeTitle>

          <Text>
            <strong>Country:</strong> {coffee.data.country}
          </Text>

          <Text>
            <strong>Description:</strong> {coffee.data.description}
          </Text>

          <IngredientsTitle>Ingredients</IngredientsTitle>

          <IngredientsList>
            {coffeeIngredients.map((ingredient) => (
              <li key={ingredient.id}>{ingredient.data.name}</li>
            ))}
          </IngredientsList>

          <Text>
            <strong>Caffeine:</strong> {coffee.data.caffeine ?? "Not specified"}
          </Text>
        </Info>
      </Content>

      <BottomSection>
        <Price>{formatPrice(coffeePrice)}</Price>

        <ButtonsGroup>
          <Button onClick={() => buyCoffee(coffee, coffeeIngredients)}>
            Buy
          </Button>

          <Button onClick={() => navigate("/coffees")}>Back to Coffees</Button>
        </ButtonsGroup>
      </BottomSection>
    </PageContainer>
  );
};

export default CoffeeDetailsPage;
