import styled from "styled-components";

export const ToastBox = styled("div")({
  position: "fixed",
  bottom: "24px",
  left: "50%",
  transform: "translateX(-50%)",
  zIndex: 1000,
  display: "flex",
  alignItems: "center",
  gap: "12px",
  maxWidth: "calc(100% - 32px)",
  padding: "14px 16px 14px 20px",
  backgroundColor: "#4a3324",
  color: "#f5ece2",
  borderRadius: "8px",
  boxShadow: "0 6px 20px rgba(0, 0, 0, 0.2)",
});

export const ToastText = styled("span")({
  fontSize: "16px",
  lineHeight: 1.4,
});

export const ActionLink = styled("button")({
  padding: 0,
  background: "transparent",
  border: "none",
  font: "inherit",
  fontSize: "16px",
  fontWeight: "600",
  color: "#e0b98a",
  textDecoration: "underline",
  textUnderlineOffset: "3px",
  whiteSpace: "nowrap",
  cursor: "pointer",

  "&:hover": {
    color: "#f5ece2",
  },
});

export const CloseButton = styled("button")({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  minWidth: "32px",
  height: "32px",
  padding: 0,
  background: "transparent",
  border: "none",
  borderRadius: "6px",
  color: "inherit",
  cursor: "pointer",

  "&:hover": {
    backgroundColor: "rgba(255, 255, 255, 0.12)",
  },
});
