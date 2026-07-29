import { useContext, useEffect } from "react";

import CoffeeCard from "../CoffeeCard/CoffeeCard";

import { CoffeeContext } from "../../context/CoffeeContext";
import { IngredientContext } from "../../context/IngredientContext";
import { CoffeeShopContext } from "../../context/CoffeeShopContext";

import {
  CoffeeListSection,
  CoffeeListTitle,
  CoffeeListContainer,
} from "./CoffeeList.styles";

const CoffeeList = () => {
  const { coffees, fetchCoffees } = useContext(CoffeeContext);

  const { ingredients, fetchIngredients } = useContext(IngredientContext);

  const { calculateCoffeePrice } = useContext(CoffeeShopContext);

  useEffect(() => {
    fetchCoffees();
    fetchIngredients();
  }, []);

  return (
    <CoffeeListSection id="coffees">
      <CoffeeListTitle>Discover Our Coffee Collection</CoffeeListTitle>

      <CoffeeListContainer>
        {coffees.map((coffee) => {
          const defaultIngredients = ingredients.filter((ingredient) =>
            coffee.data.ingredients.includes(ingredient.id),
          );

          const price = calculateCoffeePrice(defaultIngredients);

          return <CoffeeCard key={coffee.id} coffee={coffee} price={price} />;
        })}
      </CoffeeListContainer>
    </CoffeeListSection>
  );
};

export default CoffeeList;
