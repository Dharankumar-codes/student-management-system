import { FiAlertCircle, FiCheckCircle, FiInfo, FiX } from 'react-icons/fi';
import { useToast } from '../../hooks/useToast.js';

const TOAST_STYLES = {
  success: {
    container:
      'border-emerald-200 bg-white text-slate-900 dark:border-emerald-800/70 dark:bg-slate-900 dark:text-slate-100',
    icon: 'text-emerald-600 dark:text-emerald-400',
    Icon: FiCheckCircle,
  },
  error: {
    container:
      'border-red-200 bg-white text-slate-900 dark:border-red-800/70 dark:bg-slate-900 dark:text-slate-100',
    icon: 'text-red-600 dark:text-red-400',
    Icon: FiAlertCircle,
  },
  info: {
    container:
      'border-blue-200 bg-white text-slate-900 dark:border-blue-800/70 dark:bg-slate-900 dark:text-slate-100',
    icon: 'text-blue-600 dark:text-blue-400',
    Icon: FiInfo,
  },
};

export const ToastContainer = () => {
  const { toasts, dismissToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-4 top-4 z-50 flex w-full max-w-sm flex-col gap-2.5"
    >
      {toasts.map((toast) => {
        const style = TOAST_STYLES[toast.type] || TOAST_STYLES.info;
        const Icon = style.Icon;

        return (
          <div
            key={toast.id}
            role="status"
            className={`pointer-events-auto flex items-start gap-3 rounded-lg border p-3.5 shadow-md ${style.container}`}
          >
            <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${style.icon}`} />
            <div className="min-w-0 flex-1">
              {toast.title ? (
                <p className="text-xs font-semibold">{toast.title}</p>
              ) : null}
              <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
                {toast.message}
              </p>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-300"
            >
              <FiX className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
