import { createContext, useCallback, useMemo, useState } from 'react';

export const ToastContext = createContext(null);

let toastCounter = 0;

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    ({ type = 'info', title, message, duration = 4000 }) => {
      toastCounter += 1;
      const id = toastCounter;

      setToasts((prev) => [...prev, { id, type, title, message }]);

      if (duration > 0) {
        window.setTimeout(() => {
          dismissToast(id);
        }, duration);
      }

      return id;
    },
    [dismissToast]
  );

  const value = useMemo(
    () => ({
      toasts,
      showToast,
      dismissToast,
      success: (message, title = 'Success') =>
        showToast({ type: 'success', title, message }),
      error: (message, title = 'Error') =>
        showToast({ type: 'error', title, message }),
      info: (message, title = 'Notice') =>
        showToast({ type: 'info', title, message }),
    }),
    [toasts, showToast, dismissToast]
  );

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
};
