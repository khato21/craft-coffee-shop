import styled from "styled-components";
import { Link } from "react-router-dom";

export const PageContainer = styled("section")({
  width: "100%",
  padding: "60px 30px 70px",
});

export const Content = styled("div")({
  display: "flex",
  justifyContent: "center",
  alignItems: "flex-start",
  gap: "45px",

  width: "fit-content",
  margin: "0 auto",
});

export const CoffeeImage = styled("img")({
  width: "420px",
  height: "420px",

  objectFit: "cover",

  borderRadius: "18px",

  boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
});

export const Info = styled("div")({
  width: "420px",

  display: "flex",
  flexDirection: "column",

  gap: "18px",
});

export const CoffeeTitle = styled("h1")({
  margin: 0,

  fontSize: "52px",

  lineHeight: "1.1",

  color: "#2F1B14",
});

export const Text = styled("p")({
  margin: 0,

  fontSize: "22px",

  lineHeight: "1.5",

  color: "#2F1B14",
});

export const IngredientsTitle = styled("h3")({
  margin: "8px 0 0",

  fontSize: "30px",

  color: "#2F1B14",
});

export const IngredientsList = styled("ul")({
  margin: 0,

  paddingLeft: "24px",

  fontSize: "22px",

  lineHeight: "1.6",

  color: "#2F1B14",
});

/* ============================= */
/* NEW                           */
/* ============================= */

export const BottomSection = styled("div")({
  display: "flex",

  justifyContent: "space-between",

  alignItems: "center",

  width: "885px",

  margin: "40px auto 0",
});

export const Price = styled("h2")({
  margin: 0,

  fontSize: "42px",

  fontWeight: "700",

  color: "#2F1B14",

  whiteSpace: "nowrap",
});

export const ButtonsGroup = styled("div")({
  display: "flex",

  gap: "20px",

  alignItems: "center",
});

export const TopBar = styled("div")({
  display: "flex",
  justifyContent: "flex-end",
  width: "885px",
  margin: "0 auto 24px",
});

export const TopLink = styled(Link)({
  display: "inline-flex",
  alignItems: "center",
  gap: "6px",
  fontSize: "16px",
  color: "#5c4033",
  textDecoration: "underline",
  textUnderlineOffset: "3px",

  "&:hover": {
    color: "#2f1b14",
  },
});
