export const Spinner = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: 'h-4 w-4 border-2',
    md: 'h-6 w-6 border-2',
    lg: 'h-9 w-9 border-[3px]',
  };

  return (
    <span
      role="status"
      aria-label="Loading"
      className={`inline-block animate-spin rounded-full border-slate-300 border-t-blue-600 dark:border-slate-700 dark:border-t-blue-400 ${
        sizes[size] || sizes.md
      } ${className}`}
    />
  );
};

export const PageLoader = ({ message = 'Loading...' }) => (
  <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 py-12 text-center">
    <Spinner size="lg" />
    <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
      {message}
    </p>
  </div>
);
