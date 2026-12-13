import { useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import IngredientDetailsCard from "../components/IngredientDetails/IngredientDetailsCard";
import NotFoundMessage from "../components/NotFoundMessage/NotFoundMessage";

import { IngredientContext } from "../context/IngredientContext";
import { CoffeeShopContext } from "../context/CoffeeShopContext";
import { ToastContext } from "../context/ToastContext";

const IngredientDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { ingredients, loading, fetchIngredients } =
    useContext(IngredientContext);

  const { addIngredient, removeIngredient } = useContext(CoffeeShopContext);
  const { showToast } = useContext(ToastContext);

  useEffect(() => {
    if (ingredients.length === 0) {
      fetchIngredients();
    }
  }, [ingredients.length, fetchIngredients]);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  const ingredient = ingredients.find((item) => item.id === id);

  if (!ingredient) {
    return (
      <NotFoundMessage
        title="Ingredient not found."
        buttonText="Back to Ingredients"
        onBack={() => navigate("/ingredients")}
      />
    );
  }

  const handleAdd = () => {
    const added = addIngredient(ingredient);

    if (!added) {
      showToast(
        "Ingredients are sold only with a coffee. Please choose a coffee first.",
      );
    }
  };

  const handleRemove = () => {
    removeIngredient(ingredient.id);
  };

  const handleBack = () => {
    navigate("/ingredients");
  };

  return (
    <IngredientDetailsCard
      ingredient={ingredient}
      onAdd={handleAdd}
      onRemove={handleRemove}
      onBack={handleBack}
    />
  );
};

export default IngredientDetailsPage;
