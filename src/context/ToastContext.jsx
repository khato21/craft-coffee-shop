import { createContext, useCallback, useRef, useState } from "react";

import Toast from "../components/Toast/Toast";

export const ToastContext = createContext();

const TOAST_DURATION = 5000;

const ToastProvider = ({ children }) => {
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);

  const hideToast = useCallback(() => {
    clearTimeout(timerRef.current);
    setToast(null);
  }, []);

  // action (optional): { label, onClick } shown as a link inside the toast.
  const showToast = useCallback((message, action = null) => {
    clearTimeout(timerRef.current);
    setToast({ message, action });
    timerRef.current = setTimeout(() => setToast(null), TOAST_DURATION);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast && (
        <Toast
          message={toast.message}
          action={toast.action}
          onClose={hideToast}
        />
      )}
    </ToastContext.Provider>
  );
};

export default ToastProvider;
