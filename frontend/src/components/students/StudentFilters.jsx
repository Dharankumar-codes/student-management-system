import { FiRotateCcw, FiSearch } from 'react-icons/fi';
import {
  SORT_OPTIONS,
  STANDARD_COURSES,
  STUDENT_STATUSES,
} from '../../utils/constants.js';

export const StudentFilters = ({
  search,
  course,
  status,
  sortValue,
  availableCourses = [],
  onSearchChange,
  onCourseChange,
  onStatusChange,
  onSortChange,
  onReset,
}) => {
  const courseList = Array.from(
    new Set([...availableCourses, ...STANDARD_COURSES])
  ).sort((a, b) => a.localeCompare(b));

  const hasActiveFilters =
    Boolean(search) || course !== 'All' || status !== 'All' || sortValue !== 'createdAt:desc';

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <label htmlFor="student-search" className="sr-only">
            Search students by name, email, or student ID
          </label>
          <div className="relative">
            <FiSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="student-search"
              type="search"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search by name, email, or student ID..."
              className="w-full rounded-md border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
            />
          </div>
        </div>

        <div className="lg:col-span-3">
          <label htmlFor="filter-course" className="sr-only">
            Filter by course
          </label>
          <select
            id="filter-course"
            value={course}
            onChange={(event) => onCourseChange(event.target.value)}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
          >
            <option value="All">All Courses</option>
            {courseList.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-2">
          <label htmlFor="filter-status" className="sr-only">
            Filter by status
          </label>
          <select
            id="filter-status"
            value={status}
            onChange={(event) => onStatusChange(event.target.value)}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
          >
            <option value="All">All Statuses</option>
            {STUDENT_STATUSES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-2 lg:col-span-3">
          <label htmlFor="sort-students" className="sr-only">
            Sort students
          </label>
          <select
            id="sort-students"
            value={sortValue}
            onChange={(event) => onSortChange(event.target.value)}
            className="w-full truncate rounded-md border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-700 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={`${opt.sortBy}:${opt.sortOrder}`} value={`${opt.sortBy}:${opt.sortOrder}`}>
                {opt.label}
              </option>
            ))}
          </select>

          {hasActiveFilters ? (
            <button
              type="button"
              onClick={onReset}
              title="Reset filters"
              aria-label="Reset filters"
              className="shrink-0 rounded-md border border-slate-300 bg-white px-2.5 py-2 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              <FiRotateCcw className="h-4 w-4" />
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
};
