import { createContext, useCallback, useRef, useState } from "react";

import Toast from "../components/Toast/Toast";

export const ToastContext = createContext();

const TOAST_DURATION = 3000;

const ToastProvider = ({ children }) => {
  const [message, setMessage] = useState(null);
  const timerRef = useRef(null);

  const hideToast = useCallback(() => {
    clearTimeout(timerRef.current);
    setMessage(null);
  }, []);

  const showToast = useCallback((text) => {
    clearTimeout(timerRef.current);
    setMessage(text);
    timerRef.current = setTimeout(() => setMessage(null), TOAST_DURATION);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {message && <Toast message={message} onClose={hideToast} />}
    </ToastContext.Provider>
  );
};

export default ToastProvider;
