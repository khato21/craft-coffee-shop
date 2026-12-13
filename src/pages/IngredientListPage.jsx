import { useContext, useEffect } from "react";

import IngredientCard from "../components/IngredientCard/IngredientCard";

import { IngredientContext } from "../context/IngredientContext";

import {
  IngredientSection,
  IngredientTitle,
  IngredientGrid,
  StatusMessage,
} from "../styles/IngredientList.styles";

const IngredientListPage = () => {
  const { ingredients, loading, fetchIngredients } =
    useContext(IngredientContext);

  useEffect(() => {
    fetchIngredients();
  }, []);

  return (
    <IngredientSection>
      <IngredientTitle>Discover Our Ingredients</IngredientTitle>

      {loading && <StatusMessage>Loading...</StatusMessage>}

      {!loading && ingredients.length === 0 && (
        <StatusMessage>No ingredients yet.</StatusMessage>
      )}

      {!loading && ingredients.length > 0 && (
        <IngredientGrid>
          {ingredients.map((ingredient) => (
            <IngredientCard key={ingredient.id} ingredient={ingredient} />
          ))}
        </IngredientGrid>
      )}
    </IngredientSection>
  );
};

export default IngredientListPage;
