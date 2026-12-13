import { X } from "lucide-react";

import { ToastBox, ToastText, ActionLink, CloseButton } from "./Toast.styles";

const Toast = ({ message, action, onClose }) => {
  const handleAction = () => {
    action.onClick();
    onClose();
  };

  return (
    <ToastBox role="status" aria-live="polite">
      <ToastText>{message}</ToastText>

      {action && (
        <ActionLink type="button" onClick={handleAction}>
          {action.label}
        </ActionLink>
      )}
      <CloseButton type="button" aria-label="Close" onClick={onClose}>
        <X size={18} aria-hidden="true" />
      </CloseButton>
    </ToastBox>
  );
};

export default Toast;
