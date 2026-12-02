import { useCallback, useEffect, useState } from 'react';
import {
  FiArrowLeft,
  FiCalendar,
  FiEdit2,
  FiMail,
  FiMapPin,
  FiPhone,
  FiTrash2,
  FiUser,
} from 'react-icons/fi';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ConfirmDialog } from '../components/common/ConfirmDialog.jsx';
import { PageLoader } from '../components/common/Spinner.jsx';
import { StatusBadge } from '../components/common/StatusBadge.jsx';
import { useToast } from '../hooks/useToast.js';
import { deleteStudent, fetchStudentById } from '../services/studentService.js';
import { formatDate, getInitials } from '../utils/formatters.js';

export const StudentDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const loadStudent = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetchStudentById(id);
      setStudent(response.data.student);
    } catch (err) {
      setError(err.message || 'Student record could not be loaded.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadStudent();
  }, [loadStudent]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteStudent(id);
      toast.success(
        `${student.fullName} (${student.studentId}) deleted.`,
        'Student Deleted'
      );
      navigate('/students', { replace: true });
    } catch (err) {
      toast.error(err.message || 'Failed to delete student.');
      setDeleting(false);
    }
  };

  if (loading) {
    return <PageLoader message="Loading student profile..." />;
  }

  if (error || !student) {
    return (
      <div className="mx-auto max-w-xl rounded-lg border border-red-200 bg-white p-6 text-center dark:border-red-900/60 dark:bg-slate-900">
        <p className="text-sm font-medium text-red-700 dark:text-red-400">
          {error || 'Student record not found.'}
        </p>
        <Link
          to="/students"
          className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
        >
          <FiArrowLeft className="h-4 w-4" />
          Return to Students
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/students"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
        >
          <FiArrowLeft className="h-4 w-4" />
          Back to Directory
        </Link>

        <div className="flex items-center gap-2.5">
          <Link
            to={`/students/${student._id}/edit`}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <FiEdit2 className="h-4 w-4" />
            Edit
          </Link>
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-md bg-red-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            <FiTrash2 className="h-4 w-4" />
            Delete
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 border-b border-slate-200 bg-slate-50/70 p-6 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-800/40">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-blue-700 text-lg font-semibold text-white">
              {getInitials(student.fullName)}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                  {student.fullName}
                </h2>
                <StatusBadge status={student.status} />
              </div>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                <span className="tabular-nums font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
                  {student.studentId}
                </span>{' '}
                &bull; {student.course}
              </p>
            </div>
          </div>

          <div className="text-xs text-slate-500 dark:text-slate-400">
            <p>Record created: {formatDate(student.createdAt)}</p>
            <p className="mt-0.5">Last updated: {formatDate(student.updatedAt)}</p>
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2">
          <div className="flex items-start gap-3">
            <FiMail className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Email Address
              </dt>
              <dd className="mt-1 text-sm text-slate-900 dark:text-slate-100">
                {student.email}
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <FiPhone className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Mobile Number
              </dt>
              <dd className="tabular-nums mt-1 text-sm text-slate-900 dark:text-slate-100">
                {student.mobile}
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <FiUser className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Gender
              </dt>
              <dd className="mt-1 text-sm text-slate-900 dark:text-slate-100">
                {student.gender}
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <FiCalendar className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Enrollment Date
              </dt>
              <dd className="tabular-nums mt-1 text-sm text-slate-900 dark:text-slate-100">
                {formatDate(student.enrollmentDate)}
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-3 sm:col-span-2">
            <FiMapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Residential Address
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-slate-900 dark:text-slate-100">
                {student.address}
              </dd>
            </div>
          </div>
        </dl>
      </div>

      <ConfirmDialog
        isOpen={confirmOpen}
        title="Delete Student Record"
        message={`Are you sure you want to permanently delete ${student.fullName} (${student.studentId})?`}
        confirmLabel="Delete Student"
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => {
          if (!deleting) setConfirmOpen(false);
        }}
      />
    </div>
  );
};
