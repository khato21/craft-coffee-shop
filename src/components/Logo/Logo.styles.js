import styled from "styled-components";
import { Link } from "react-router-dom";

export const LogoLink = styled(Link)({
  color: "#d4a373",
  textDecoration: "none",

  fontSize: "40px",
  fontWeight: "600",

  fontFamily: "Georgia, serif",

  transition: "color 0.3s ease",

  "&:hover": {
    color: "#e6b98c",
  },
});
