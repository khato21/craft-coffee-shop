import styled from "styled-components";
import { NavLink } from "react-router-dom";

export const NavigationContainer = styled("nav")({
  display: "flex",
  gap: "32px",
  alignItems: "center",
});

export const NavigationLink = styled(NavLink)({
  textDecoration: "none",
  color: "#ffffff",
  fontSize: "18px",
  fontWeight: "500",
  transition: "color 0.3s ease",

  "&:hover": {
    color: "#d4a373",
  },

  "&.active": {
    color: "#d4a373",
  },
});
