import styled from "styled-components";

export const CardContainer = styled("article")({
  width: "320px",
  borderRadius: "16px",
  overflow: "hidden",
  backgroundColor: "#E8D2B8",
  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
});

export const CardImage = styled("img")({
  width: "100%",
  height: "220px",
  objectFit: "cover",
  display: "block",
});

export const CardContent = styled("div")({
  padding: "24px",
});

export const CoffeeTitle = styled("h3")({
  fontSize: "28px",
  color: "#2F1B14",
  marginBottom: "12px",
});

export const CoffeeCountry = styled("p")({
  color: "#D4A373",
  fontWeight: "600",
  marginBottom: "12px",
});

export const CoffeeDescription = styled("p")({
  color: "#5C4033",
  lineHeight: "1.6",
  marginBottom: "24px",
});

export const BottomRow = styled("div")({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "20px",
  marginTop: "24px",
});

export const Price = styled("h3")({
  margin: 0,
  fontSize: "30px",
  fontWeight: "700",
  color: "#2F1B14",

  /* მთავარი ცვლილებები */
  whiteSpace: "nowrap",
  flexShrink: 0,
  minWidth: "120px",
});
