import { createContext, useState } from "react";
import { calculateCoffeePrice, calculateTotalPrice } from "../utils/priceUtils";

export const CoffeeShopContext = createContext();

// The shop works like a real one:
// 1. "Add to cart" puts a coffee into the cart (nothing is bought yet).
// 2. Extra ingredients go to the coffee that was added last.
// 3. In the cart each coffee has a checkbox; "Buy" orders only the checked ones.
const CoffeeShopProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  // The coffee that receives extra ingredients (the one added last).
  const [selectedCoffeeId, setSelectedCoffeeId] = useState(null);
  // Lives here (not in MainLayout) so a toast link on any page can open the cart.
  const [isCartOpen, setIsCartOpen] = useState(false);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  // If the coffee that was receiving extras leaves the cart, extras go to the
  // last coffee still in the cart; if the cart is empty, to nobody.
  const syncSelectedCoffee = (nextCart) => {
    const stillInCart = nextCart.some(
      (item) => item.coffee.id === selectedCoffeeId,
    );

    if (!stillInCart) {
      setSelectedCoffeeId(nextCart.at(-1)?.coffee.id ?? null);
    }
  };

  const addCoffeeToCart = (coffee, defaultIngredients) => {
    if (!coffee) return;

    setSelectedCoffeeId(coffee.id);

    setCart((prevCart) => {
      const existingCoffee = prevCart.find(
        (item) => item.coffee.id === coffee.id,
      );

      if (existingCoffee) {
        return prevCart.map((item) =>
          item.coffee.id === coffee.id
            ? { ...item, quantity: item.quantity + 1, isChecked: true }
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
          // New items are checked: by default the customer buys what they chose.
          isChecked: true,
        },
      ];
    });
  };

  const increaseQuantity = (coffeeId) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.coffee.id === coffeeId
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    );
  };

  // "−" lowers the quantity; at 1 it takes the coffee out of the cart
  // completely (quantity 0 = not in the cart), like the Remove link.
  const decreaseQuantity = (coffeeId) => {
    const nextCart = cart
      .map((item) =>
        item.coffee.id === coffeeId
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      )
      .filter((item) => item.quantity > 0);

    setCart(nextCart);
    syncSelectedCoffee(nextCart);
  };

  const removeCoffee = (coffeeId) => {
    const nextCart = cart.filter((item) => item.coffee.id !== coffeeId);

    setCart(nextCart);
    syncSelectedCoffee(nextCart);
  };

  // Checked = will be bought; unchecked = stays in the cart for later.
  const toggleChecked = (coffeeId) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.coffee.id === coffeeId
          ? { ...item, isChecked: !item.isChecked }
          : item,
      ),
    );
  };

  // Buys the checked coffees: they leave the cart, unchecked ones stay.
  // Returns what was bought, so the cart can show a toast.
  const checkout = () => {
    const boughtItems = cart.filter((item) => item.isChecked);
    const nextCart = cart.filter((item) => !item.isChecked);

    setCart(nextCart);
    syncSelectedCoffee(nextCart);

    return boughtItems;
  };

  const clearCart = () => {
    setCart([]);
    setSelectedCoffeeId(null);
  };

  // Returns the coffee the ingredient was added to (for the toast),
  // or null when the cart has no coffee yet.
  const addIngredient = (ingredient) => {
    const targetItem = cart.find((item) => item.coffee.id === selectedCoffeeId);

    if (!targetItem) return null;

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
                ? { ...extra, quantity: extra.quantity + 1 }
                : extra,
            ),
          };
        }

        return {
          ...item,
          extraIngredients: [
            ...item.extraIngredients,
            { ...ingredient, quantity: 1 },
          ],
        };
      }),
    );

    return targetItem.coffee;
  };

  // Removes one extra completely from a given coffee (the × in the cart).
  const removeExtra = (coffeeId, ingredientId) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.coffee.id === coffeeId
          ? {
              ...item,
              extraIngredients: item.extraIngredients.filter(
                (extra) => extra.id !== ingredientId,
              ),
            }
          : item,
      ),
    );
  };

  return (
    <CoffeeShopContext.Provider
      value={{
        cart,
        selectedCoffeeId,
        isCartOpen,
        openCart,
        closeCart,
        addCoffeeToCart,
        increaseQuantity,
        decreaseQuantity,
        removeCoffee,
        toggleChecked,
        checkout,
        clearCart,
        addIngredient,
        removeExtra,
        calculateCoffeePrice,
        calculateTotalPrice,
      }}
    >
      {children}
    </CoffeeShopContext.Provider>
  );
};

export default CoffeeShopProvider;
