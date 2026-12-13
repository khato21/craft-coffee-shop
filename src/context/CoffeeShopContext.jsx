import { createContext, useState } from "react";
import { calculateCoffeePrice, calculateTotalPrice } from "../utils/priceUtils";

export const CoffeeShopContext = createContext();

const CoffeeShopProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [selectedCoffeeId, setSelectedCoffeeId] = useState(null);
  const buyCoffee = (coffee, defaultIngredients) => {
    if (!coffee) return;

    setSelectedCoffeeId(coffee.id);

    setCart((prevCart) => {
      const existingCoffee = prevCart.find(
        (item) => item.coffee.id === coffee.id,
      );

      if (existingCoffee) {
        return prevCart.map((item) =>
          item.coffee.id === coffee.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item,
        );
      }

      return [
        ...prevCart,
        {
          coffee,
          defaultIngredients: defaultIngredients || [],
          quantity: 1,
          extraIngredients: [],
        },
      ];
    });
  };
  const removeCoffee = (coffeeId) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.coffee.id === coffeeId
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };
  const clearCart = () => {
    setCart([]);
    setSelectedCoffeeId(null);
  };
  // Returns false when no coffee is selected, so the page can tell the user why.
  const addIngredient = (ingredient) => {
    if (!selectedCoffeeId) return false;

    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.coffee.id !== selectedCoffeeId) {
          return item;
        }

        const existingIngredient = item.extraIngredients.find(
          (extra) => extra.id === ingredient.id,
        );

        if (existingIngredient) {
          return {
            ...item,
            extraIngredients: item.extraIngredients.map((extra) =>
              extra.id === ingredient.id
                ? {
                    ...extra,
                    quantity: extra.quantity + 1,
                  }
                : extra,
            ),
          };
        }

        return {
          ...item,
          extraIngredients: [
            ...item.extraIngredients,
            {
              ...ingredient,
              quantity: 1,
            },
          ],
        };
      }),
    );

    return true;
  };
  const removeIngredient = (ingredientId) => {
    if (!selectedCoffeeId) return;

    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.coffee.id !== selectedCoffeeId) {
          return item;
        }

        return {
          ...item,
          extraIngredients: item.extraIngredients
            .map((extra) =>
              extra.id === ingredientId
                ? {
                    ...extra,
                    quantity: extra.quantity - 1,
                  }
                : extra,
            )
            .filter((extra) => extra.quantity > 0),
        };
      }),
    );
  };

  return (
    <CoffeeShopContext.Provider
      value={{
        cart,
        selectedCoffeeId,
        buyCoffee,
        removeCoffee,
        clearCart,
        addIngredient,
        removeIngredient,
        calculateCoffeePrice,
        calculateTotalPrice,
      }}
    >
      {children}
    </CoffeeShopContext.Provider>
  );
};

export default CoffeeShopProvider;
