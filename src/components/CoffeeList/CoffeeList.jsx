import { useContext, useEffect } from "react";

import CoffeeCard from "../CoffeeCard/CoffeeCard";

import { CoffeeContext } from "../../context/CoffeeContext";
import { IngredientContext } from "../../context/IngredientContext";
import { CoffeeShopContext } from "../../context/CoffeeShopContext";

import {
  CoffeeListSection,
  CoffeeListTitle,
  CoffeeListContainer,
  StatusMessage,
} from "./CoffeeList.styles";

const CoffeeList = () => {
  const { coffees, loading, fetchCoffees } = useContext(CoffeeContext);

  const { ingredients, fetchIngredients } = useContext(IngredientContext);

  const { calculateCoffeePrice } = useContext(CoffeeShopContext);

  // On /coffees only the coffees request is sent: the admin saves each
  // coffee's totalPrice. Ingredients are loaded only for older coffees
  // that were saved before totalPrice existed.
  useEffect(() => {
    fetchCoffees();
  }, []);

  const needsIngredients = coffees.some(
    (coffee) => coffee.data.totalPrice == null,
  );

  useEffect(() => {
    if (needsIngredients && ingredients.length === 0) {
      fetchIngredients();
    }
  }, [needsIngredients]);

  return (
    <CoffeeListSection id="coffees">
      <CoffeeListTitle>Discover Our Coffee Collection</CoffeeListTitle>

      {loading && <StatusMessage>Loading...</StatusMessage>}

      {!loading && coffees.length === 0 && (
        <StatusMessage>No coffees yet.</StatusMessage>
      )}

      <CoffeeListContainer>
        {coffees.map((coffee) => {
          const price =
            coffee.data.totalPrice ??
            calculateCoffeePrice(
              ingredients.filter((ingredient) =>
                coffee.data.ingredients.includes(ingredient.id),
              ),
            );

          return <CoffeeCard key={coffee.id} coffee={coffee} price={price} />;
        })}
      </CoffeeListContainer>
    </CoffeeListSection>
  );
};

export default CoffeeList;
