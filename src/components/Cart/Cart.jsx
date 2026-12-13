import { useContext } from "react";
import { Minus, Plus, X } from "lucide-react";

import Button from "../Button/Button";
import { CoffeeShopContext } from "../../context/CoffeeShopContext";
import { CurrencyContext } from "../../context/CurrencyContext";
import { ToastContext } from "../../context/ToastContext";

import {
  CartContainer,
  CartTitle,
  CartItem,
  ItemHeader,
  Checkbox,
  CoffeeName,
  CartText,
  IncludesText,
  ExtraList,
  ExtraItem,
  ExtraPrice,
  RemoveExtraButton,
  QuantityRow,
  QuantityControl,
  QuantityButton,
  QuantityValue,
  ItemTotal,
  RemoveLink,
  GrandTotal,
  CheckoutHint,
  CheckoutButtonWrapper,
} from "./Cart.styles";

const Cart = () => {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeCoffee,
    toggleChecked,
    checkout,
    removeExtra,
    closeCart,
    calculateTotalPrice,
  } = useContext(CoffeeShopContext);

  const { formatPrice } = useContext(CurrencyContext);
  const { showToast } = useContext(ToastContext);

  // Only checked coffees count: the total is what "Buy" will charge.
  const checkedItems = cart.filter((item) => item.isChecked);

  const grandTotal = checkedItems.reduce(
    (sum, item) => sum + calculateTotalPrice(item),
    0,
  );

  const checkedCount = checkedItems.reduce(
    (sum, item) => sum + item.quantity,
    0,
  );

  const handleBuy = () => {
    const boughtItems = checkout();
    const leftInCart = cart.length - boughtItems.length;

    // Unchecked coffees stay; if nothing is left, the cart closes.
    if (leftInCart === 0) {
      closeCart();
    }

    showToast(
      leftInCart > 0
        ? `Thank you! Your order is placed. ${leftInCart} item(s) are still in your cart.`
        : "Thank you! Your order is placed.",
    );
  };

  if (cart.length === 0) {
    return (
      <CartContainer>
        <CartTitle>Cart</CartTitle>
        <CartText>Your cart is empty.</CartText>
      </CartContainer>
    );
  }

  return (
    <CartContainer>
      <CartTitle>Cart</CartTitle>

      {cart.map((item) => (
        <CartItem key={item.coffee.id} $isChecked={item.isChecked}>
          <ItemHeader>
            {/* Checked = will be bought; unchecked = stays for later */}
            <Checkbox
              type="checkbox"
              checked={item.isChecked}
              onChange={() => toggleChecked(item.coffee.id)}
              aria-label={`Buy ${item.coffee.data.title}`}
            />

            <CoffeeName>{item.coffee.data.title}</CoffeeName>
          </ItemHeader>

          {item.defaultIngredients.length > 0 && (
            <IncludesText>
              Includes:{" "}
              {item.defaultIngredients
                .map((ingredient) => ingredient.data.name)
                .join(", ")}
            </IncludesText>
          )}

          {/* Extras the customer added, each removable with × */}
          {item.extraIngredients.length > 0 && (
            <ExtraList>
              {item.extraIngredients.map((extra) => (
                <ExtraItem key={extra.id}>
                  <span>
                    + {extra.data.name} × {extra.quantity}
                  </span>

                  <ExtraPrice>
                    {formatPrice(extra.data.price * extra.quantity)}

                    <RemoveExtraButton
                      type="button"
                      onClick={() => removeExtra(item.coffee.id, extra.id)}
                      aria-label={`Remove ${extra.data.name}`}
                    >
                      <X size={14} aria-hidden="true" />
                    </RemoveExtraButton>
                  </ExtraPrice>
                </ExtraItem>
              ))}
            </ExtraList>
          )}

          <QuantityRow>
            <QuantityControl>
              <QuantityButton
                type="button"
                onClick={() => decreaseQuantity(item.coffee.id)}
                aria-label={
                  item.quantity === 1
                    ? `Remove ${item.coffee.data.title}`
                    : "Decrease quantity"
                }
              >
                <Minus size={16} aria-hidden="true" />
              </QuantityButton>

              <QuantityValue>{item.quantity}</QuantityValue>

              <QuantityButton
                type="button"
                onClick={() => increaseQuantity(item.coffee.id)}
                aria-label="Increase quantity"
              >
                <Plus size={16} aria-hidden="true" />
              </QuantityButton>
            </QuantityControl>

            <ItemTotal>{formatPrice(calculateTotalPrice(item))}</ItemTotal>
          </QuantityRow>

          <RemoveLink
            type="button"
            onClick={() => removeCoffee(item.coffee.id)}
          >
            Remove
          </RemoveLink>
        </CartItem>
      ))}

      <GrandTotal>
        <span>Total</span>
        <span>{formatPrice(grandTotal)}</span>
      </GrandTotal>

      {checkedCount === 0 && (
        <CheckoutHint>Check at least one coffee to buy.</CheckoutHint>
      )}

      <CheckoutButtonWrapper>
        <Button onClick={handleBuy} disabled={checkedCount === 0}>
          Buy{checkedCount > 0 ? ` (${checkedCount})` : ""}
        </Button>
      </CheckoutButtonWrapper>
    </CartContainer>
  );
};

export default Cart;
