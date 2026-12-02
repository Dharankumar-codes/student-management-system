import { FiBookOpen, FiMoon, FiSun } from 'react-icons/fi';
import { Outlet } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme.js';

export const AuthLayout = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="flex min-h-screen flex-col justify-between bg-slate-50 px-4 py-6 dark:bg-slate-950">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-blue-700 text-white">
            <FiBookOpen className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              CampusDesk
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Student Management System
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="rounded-md border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          {isDark ? <FiSun className="h-4 w-4" /> : <FiMoon className="h-4 w-4" />}
        </button>
      </header>

      <main className="mx-auto my-8 w-full max-w-md">
        <Outlet />
      </main>

      <footer className="mx-auto w-full max-w-5xl text-center text-xs text-slate-500 dark:text-slate-400">
        CampusDesk Academic Administration &bull; Built with the MERN Stack
      </footer>
    </div>
  );
};
