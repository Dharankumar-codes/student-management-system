import { FiEdit2, FiEye, FiTrash2 } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { formatDate } from '../../utils/formatters.js';
import { StatusBadge } from '../common/StatusBadge.jsx';

export const StudentTable = ({ students, onRequestDelete }) => (
  <div className="overflow-x-auto">
    <table className="w-full border-collapse text-left text-sm">
      <thead>
        <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400">
          <th className="px-4 py-3">Student ID</th>
          <th className="px-4 py-3">Student Name</th>
          <th className="px-4 py-3">Course</th>
          <th className="hidden px-4 py-3 md:table-cell">Mobile</th>
          <th className="hidden px-4 py-3 lg:table-cell">Enrollment Date</th>
          <th className="px-4 py-3">Status</th>
          <th className="px-4 py-3 text-right">Actions</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
        {students.map((student) => (
          <tr
            key={student._id}
            className="bg-white transition-colors hover:bg-slate-50/80 dark:bg-slate-900 dark:hover:bg-slate-800/40"
          >
            <td className="tabular-nums whitespace-nowrap px-4 py-3.5 font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
              {student.studentId}
            </td>
            <td className="px-4 py-3.5">
              <div className="font-medium text-slate-900 dark:text-slate-100">
                {student.fullName}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {student.email}
              </div>
            </td>
            <td className="whitespace-nowrap px-4 py-3.5 text-slate-700 dark:text-slate-300">
              {student.course}
            </td>
            <td className="tabular-nums hidden whitespace-nowrap px-4 py-3.5 text-slate-600 md:table-cell dark:text-slate-300">
              {student.mobile}
            </td>
            <td className="tabular-nums hidden whitespace-nowrap px-4 py-3.5 text-slate-600 lg:table-cell dark:text-slate-300">
              {formatDate(student.enrollmentDate)}
            </td>
            <td className="whitespace-nowrap px-4 py-3.5">
              <StatusBadge status={student.status} />
            </td>
            <td className="whitespace-nowrap px-4 py-3.5 text-right">
              <div className="inline-flex items-center justify-end gap-1">
                <Link
                  to={`/students/${student._id}`}
                  title="View student details"
                  aria-label={`View ${student.fullName}`}
                  className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-blue-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-blue-400"
                >
                  <FiEye className="h-4 w-4" />
                </Link>
                <Link
                  to={`/students/${student._id}/edit`}
                  title="Edit student"
                  aria-label={`Edit ${student.fullName}`}
                  className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                >
                  <FiEdit2 className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => onRequestDelete(student)}
                  title="Delete student"
                  aria-label={`Delete ${student.fullName}`}
                  className="rounded-md p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-600 dark:text-slate-400 dark:hover:bg-red-950/50 dark:hover:text-red-400"
                >
                  <FiTrash2 className="h-4 w-4" />
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
