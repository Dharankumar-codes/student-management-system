import { Link } from 'react-router-dom';
import { FiMenu, FiMoon, FiPlus, FiSun } from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth.js';
import { useTheme } from '../../hooks/useTheme.js';
import { getInitials } from '../../utils/formatters.js';

export const Navbar = ({ title, onOpenMobileMenu }) => {
  const { user } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="rounded-md border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 lg:hidden dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <FiMenu className="h-4 w-4" />
        </button>
        <h1 className="text-base font-semibold text-slate-900 sm:text-lg dark:text-slate-100">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-2.5">
        <Link
          to="/students/add"
          className="hidden items-center gap-1.5 rounded-md bg-blue-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-800 sm:inline-flex"
        >
          <FiPlus className="h-3.5 w-3.5" />
          Add Student
        </Link>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="rounded-md border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
        >
          {isDark ? <FiSun className="h-4 w-4" /> : <FiMoon className="h-4 w-4" />}
        </button>

        <Link
          to="/profile"
          className="flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded bg-blue-700 text-[10px] font-semibold text-white">
            {getInitials(user?.name)}
          </span>
          <span className="hidden max-w-[120px] truncate md:inline">
            {user?.name || 'Profile'}
          </span>
        </Link>
      </div>
    </header>
  );
};
