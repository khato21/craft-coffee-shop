import styled from "styled-components";

export const CoffeeListContainer = styled("section")({
  display: "grid",

  gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",

  gap: "32px",

  marginTop: "80px",
});
