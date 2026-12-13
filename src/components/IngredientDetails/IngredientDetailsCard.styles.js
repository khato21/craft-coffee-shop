import styled from "styled-components";
import { Link } from "react-router-dom";

export const PageContainer = styled("section")({
  maxWidth: "1100px",
  margin: "0 auto",
  padding: "60px 40px 80px",
});

export const IngredientName = styled("h1")({
  margin: "0 0 60px",
  textAlign: "center",
  fontSize: "64px",
  fontWeight: "700",
  color: "#2f1b14",
  lineHeight: "1.1",
});

export const Content = styled("div")({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "70px",
  marginBottom: "70px",
});

export const IngredientImage = styled("img")({
  width: "300px",
  height: "300px",
  objectFit: "cover",
  borderRadius: "18px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
  flexShrink: 0,
});

export const Info = styled("div")({
  width: "480px",

  marginLeft: "70px",

  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",

  gap: "28px",
});

export const Label = styled("p")({
  margin: 0,
  fontSize: "24px",
  lineHeight: "1.6",
  color: "#2f1b14",
});

export const BottomRow = styled("div")({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: "20px",
});

export const Price = styled("h2")({
  margin: 0,
  fontSize: "52px",
  fontWeight: "700",
  color: "#2f1b14",
});

export const ButtonsGroup = styled("div")({
  display: "flex",
  gap: "20px",

  marginRight: "60px",
});

export const TopBar = styled("div")({
  display: "flex",
  justifyContent: "flex-end",
  marginBottom: "8px",
});

export const BackLink = styled(Link)({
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
