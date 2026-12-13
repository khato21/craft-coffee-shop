import { X } from "lucide-react";

import { ToastBox, ToastText, CloseButton } from "./Toast.styles";

const Toast = ({ message, onClose }) => {
  return (
    <ToastBox role="status" aria-live="polite">
      <ToastText>{message}</ToastText>
      <CloseButton type="button" aria-label="Close" onClick={onClose}>
        <X size={18} aria-hidden="true" />
      </CloseButton>
    </ToastBox>
  );
};

export default Toast;
