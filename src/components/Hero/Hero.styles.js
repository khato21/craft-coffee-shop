import styled from "styled-components";

export const HeroContainer = styled("section")({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  minHeight: "70vh",
});

export const HeroContent = styled("div")({
  flex: 1,
});

export const HeroImage = styled("div")({
  flex: 1,
});

export const HeroTitle = styled("h1")({
  fontSize: "64px",
  fontWeight: "700",
  lineHeight: "1.2",
  color: "#2f1b14",

  marginBottom: "24px",
});

export const HeroDescription = styled("p")({
  fontSize: "20px",
  lineHeight: "1.8",
  color: "#5c4033",

  marginBottom: "40px",
});
