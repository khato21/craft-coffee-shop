import styled from "styled-components";

const TEXT = "#2f1b14";
const MUTED = "#5c4033";
const ACCENT = "#a06b3b";

export const CartContainer = styled("div")({
  display: "flex",
  flexDirection: "column",
});

export const CartTitle = styled("h2")({
  margin: "0 0 24px",
  fontSize: "42px",
  color: TEXT,
});

// Unchecked coffees fade a little: still in the cart, but not being bought.
export const CartItem = styled("div")(({ $isChecked }) => ({
  paddingBottom: "18px",
  marginBottom: "18px",
  borderBottom: "1px solid rgba(47,27,20,.2)",
  opacity: $isChecked ? 1 : 0.55,
  transition: "opacity .2s ease",
}));

export const ItemHeader = styled("div")({
  display: "flex",
  alignItems: "center",
  gap: "12px",
  marginBottom: "8px",
});

export const Checkbox = styled("input")({
  width: "20px",
  height: "20px",
  margin: 0,
  flexShrink: 0,
  accentColor: ACCENT,
  cursor: "pointer",
});

export const CoffeeName = styled("h3")({
  margin: 0,
  fontSize: "30px",
  color: TEXT,
});

export const CartText = styled("p")({
  margin: "4px 0",
  fontSize: "20px",
  color: TEXT,
});

export const IncludesText = styled("p")({
  margin: "4px 0 8px",
  fontSize: "16px",
  color: MUTED,
});

export const ExtraList = styled("ul")({
  margin: "4px 0 8px",
  padding: 0,
  listStyle: "none",
});

export const ExtraItem = styled("li")({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "12px",
  fontSize: "18px",
  color: TEXT,
});

export const ExtraPrice = styled("span")({
  display: "flex",
  alignItems: "center",
  gap: "4px",
});

export const RemoveExtraButton = styled("button")({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "24px",
  height: "24px",
  padding: 0,
  background: "transparent",
  border: "none",
  borderRadius: "50%",
  color: MUTED,
  cursor: "pointer",

  "&:hover": {
    backgroundColor: "rgba(160,107,59,.18)",
    color: TEXT,
  },
});

export const QuantityRow = styled("div")({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: "12px",
});

export const QuantityControl = styled("div")({
  display: "flex",
  alignItems: "center",
  border: `1px solid ${ACCENT}`,
  borderRadius: "8px",
  overflow: "hidden",
});

export const QuantityButton = styled("button")({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "34px",
  height: "34px",
  padding: 0,
  background: "transparent",
  border: "none",
  color: TEXT,
  cursor: "pointer",

  "&:hover:not(:disabled)": {
    backgroundColor: "rgba(160,107,59,.18)",
  },

  "&:disabled": {
    opacity: 0.35,
    cursor: "default",
  },
});

export const QuantityValue = styled("span")({
  minWidth: "32px",
  textAlign: "center",
  fontSize: "18px",
  color: TEXT,
});

export const ItemTotal = styled("span")({
  fontSize: "20px",
  fontWeight: "700",
  color: TEXT,
});

// A quiet text link: removing is a secondary action next to buying.
export const RemoveLink = styled("button")({
  marginTop: "10px",
  padding: 0,
  background: "transparent",
  border: "none",
  font: "inherit",
  fontSize: "15px",
  color: MUTED,
  textDecoration: "underline",
  textUnderlineOffset: "3px",
  cursor: "pointer",

  "&:hover": {
    color: TEXT,
  },
});

export const GrandTotal = styled("div")({
  marginTop: "10px",
  paddingTop: "18px",
  borderTop: "2px solid #B9956C",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  fontSize: "28px",
  fontWeight: "700",
  color: TEXT,
});

export const CheckoutHint = styled("p")({
  margin: "12px 0 0",
  fontSize: "15px",
  color: MUTED,
});

export const CheckoutButtonWrapper = styled("div")({
  marginTop: "20px",

  "& > button": {
    width: "100%",
  },

  "& > button:disabled": {
    opacity: 0.5,
    cursor: "default",
  },
});
