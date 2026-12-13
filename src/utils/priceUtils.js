export const calculateCoffeePrice = (defaultIngredients = []) => {
  const basePrice = 2;

  const ingredientsPrice = defaultIngredients.reduce(
    (total, ingredient) => total + ingredient.data.price,
    0,
  );

  return basePrice + ingredientsPrice;
};

export const calculateTotalPrice = (cartItem) => {
  const basePrice = 2;

  const defaultIngredientsPrice =
    cartItem.defaultIngredients?.reduce(
      (total, ingredient) => total + ingredient.data.price,
      0,
    ) || 0;

  const extraIngredientsPrice =
    cartItem.extraIngredients?.reduce(
      (total, ingredient) =>
        total + ingredient.data.price * ingredient.quantity,
      0,
    ) || 0;

  return (
    (basePrice + defaultIngredientsPrice + extraIngredientsPrice) *
    cartItem.quantity
  );
};
