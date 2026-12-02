export const FormField = ({
  id,
  label,
  required = false,
  error = '',
  helper = '',
  children,
}) => (
  <div>
    <label
      htmlFor={id}
      className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200"
    >
      {label}
      {required ? <span className="ml-1 text-red-600 dark:text-red-400">*</span> : null}
    </label>
    {children}
    {error ? (
      <p id={`${id}-error`} role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
        {error}
      </p>
    ) : helper ? (
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{helper}</p>
    ) : null}
  </div>
);

export const inputBaseClass = (hasError) =>
  `w-full rounded-md border bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 ${
    hasError
      ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
      : 'border-slate-300 focus:border-blue-600 focus:ring-blue-600/20 dark:border-slate-700 dark:focus:border-blue-500'
  }`;
