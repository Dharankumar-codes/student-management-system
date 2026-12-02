export const StatCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  accentClass = 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-900',
}) => (
  <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {title}
        </p>
        <p className="tabular-nums mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">
          {value}
        </p>
        {subtitle ? (
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {subtitle}
          </p>
        ) : null}
      </div>

      {Icon ? (
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md border ${accentClass}`}
        >
          <Icon className="h-5 w-5" />
        </div>
      ) : null}
    </div>
  </div>
);
