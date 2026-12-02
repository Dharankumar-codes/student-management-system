import { FiInbox } from 'react-icons/fi';

export const EmptyState = ({
  icon: Icon = FiInbox,
  title = 'No records found',
  description = 'There are no items to display right now.',
  action = null,
}) => (
  <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-900">
    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
      <Icon className="h-5 w-5" />
    </div>
    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
      {title}
    </h3>
    <p className="mt-1 max-w-md text-sm text-slate-500 dark:text-slate-400">
      {description}
    </p>
    {action ? <div className="mt-5">{action}</div> : null}
  </div>
);
