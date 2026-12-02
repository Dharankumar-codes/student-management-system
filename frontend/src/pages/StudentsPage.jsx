import { useCallback, useEffect, useState } from 'react';
import { FiUserPlus, FiUsers } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { ConfirmDialog } from '../components/common/ConfirmDialog.jsx';
import { EmptyState } from '../components/common/EmptyState.jsx';
import { Pagination } from '../components/common/Pagination.jsx';
import { PageLoader } from '../components/common/Spinner.jsx';
import { StudentFilters } from '../components/students/StudentFilters.jsx';
import { StudentTable } from '../components/students/StudentTable.jsx';
import { useDebounce } from '../hooks/useDebounce.js';
import { useToast } from '../hooks/useToast.js';
import { deleteStudent, fetchStudents } from '../services/studentService.js';

export const StudentsPage = () => {
  const [students, setStudents] = useState([]);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 1,
    hasNextPage: false,
    hasPrevPage: false,
  });
  const [availableCourses, setAvailableCourses] = useState([]);

  const [search, setSearch] = useState('');
  const [course, setCourse] = useState('All');
  const [status, setStatus] = useState('All');
  const [sortValue, setSortValue] = useState('createdAt:desc');
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [studentToDelete, setStudentToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const debouncedSearch = useDebounce(search, 350);
  const toast = useToast();

  const loadStudents = useCallback(async () => {
    setLoading(true);
    setError('');
    const [sortBy, sortOrder] = sortValue.split(':');

    try {
      const response = await fetchStudents({
        search: debouncedSearch,
        course,
        status,
        sortBy,
        sortOrder,
        page,
        limit: 10,
      });

      setStudents(response.data.students || []);
      setPagination(response.data.pagination);
      setAvailableCourses(response.data.availableCourses || []);
    } catch (err) {
      setError(err.message || 'Unable to load student records.');
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, course, status, sortValue, page]);

  useEffect(() => {
    loadStudents();
  }, [loadStudents]);

  const handleSearchChange = (value) => {
    setSearch(value);
    setPage(1);
  };

  const handleCourseChange = (value) => {
    setCourse(value);
    setPage(1);
  };

  const handleStatusChange = (value) => {
    setStatus(value);
    setPage(1);
  };

  const handleSortChange = (value) => {
    setSortValue(value);
    setPage(1);
  };

  const handleResetFilters = () => {
    setSearch('');
    setCourse('All');
    setStatus('All');
    setSortValue('createdAt:desc');
    setPage(1);
  };

  const handleConfirmDelete = async () => {
    if (!studentToDelete) return;
    setDeleting(true);

    try {
      await deleteStudent(studentToDelete._id);
      toast.success(
        `${studentToDelete.fullName} (${studentToDelete.studentId}) has been removed.`,
        'Student Deleted'
      );
      setStudentToDelete(null);

      if (students.length === 1 && page > 1) {
        setPage((prev) => prev - 1);
      } else {
        loadStudents();
      }
    } catch (err) {
      toast.error(err.message || 'Failed to delete student record.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            All Students
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Search, filter, sort, and manage student enrollments.
          </p>
        </div>

        <Link
          to="/students/add"
          className="inline-flex items-center justify-center gap-1.5 rounded-md bg-blue-700 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-800"
        >
          <FiUserPlus className="h-4 w-4" />
          Add Student
        </Link>
      </div>

      <StudentFilters
        search={search}
        course={course}
        status={status}
        sortValue={sortValue}
        availableCourses={availableCourses}
        onSearchChange={handleSearchChange}
        onCourseChange={handleCourseChange}
        onStatusChange={handleStatusChange}
        onSortChange={handleSortChange}
        onReset={handleResetFilters}
      />

      {loading ? (
        <div className="rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <PageLoader message="Loading student records..." />
        </div>
      ) : error ? (
        <div className="rounded-lg border border-red-200 bg-white p-6 text-center dark:border-red-900/60 dark:bg-slate-900">
          <p className="text-sm font-medium text-red-700 dark:text-red-400">
            {error}
          </p>
          <button
            type="button"
            onClick={loadStudents}
            className="mt-3 rounded-md bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
          >
            Try Again
          </button>
        </div>
      ) : students.length === 0 ? (
        <EmptyState
          icon={FiUsers}
          title={
            search || course !== 'All' || status !== 'All'
              ? 'No matching students'
              : 'No student records yet'
          }
          description={
            search || course !== 'All' || status !== 'All'
              ? 'Try adjusting your search query or clearing active filters.'
              : 'Get started by enrolling your first student into the directory.'
          }
          action={
            search || course !== 'All' || status !== 'All' ? (
              <button
                type="button"
                onClick={handleResetFilters}
                className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                Clear Filters
              </button>
            ) : (
              <Link
                to="/students/add"
                className="inline-flex items-center gap-1.5 rounded-md bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
              >
                <FiUserPlus className="h-4 w-4" />
                Add First Student
              </Link>
            )
          }
        />
      ) : (
        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <StudentTable
            students={students}
            onRequestDelete={(student) => setStudentToDelete(student)}
          />
          <Pagination pagination={pagination} onPageChange={setPage} />
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(studentToDelete)}
        title="Delete Student Record"
        message={
          studentToDelete
            ? `Are you sure you want to permanently remove ${studentToDelete.fullName} (${studentToDelete.studentId})? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete Student"
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          if (!deleting) setStudentToDelete(null);
        }}
      />
    </div>
  );
};
