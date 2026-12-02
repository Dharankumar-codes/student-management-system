import { useCallback, useEffect, useState } from 'react';
import { FiArrowLeft } from 'react-icons/fi';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { PageLoader } from '../components/common/Spinner.jsx';
import { StudentForm } from '../components/students/StudentForm.jsx';
import { useToast } from '../hooks/useToast.js';
import { fetchStudentById, updateStudent } from '../services/studentService.js';

export const EditStudentPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [serverFieldErrors, setServerFieldErrors] = useState(null);

  const loadStudent = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const response = await fetchStudentById(id);
      setStudent(response.data.student);
    } catch (error) {
      setLoadError(error.message || 'Unable to load student record.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadStudent();
  }, [loadStudent]);

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    setServerError('');
    setServerFieldErrors(null);

    try {
      await updateStudent(id, payload);
      toast.success('Student record updated successfully.', 'Changes Saved');
      navigate(`/students/${id}`, { replace: true });
    } catch (error) {
      setServerError(error.message || 'Unable to update student record.');
      if (error.errors) {
        setServerFieldErrors(error.errors);
      }
      toast.error(error.message || 'Failed to update student.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <PageLoader message="Loading student record..." />;
  }

  if (loadError) {
    return (
      <div className="mx-auto max-w-xl rounded-lg border border-red-200 bg-white p-6 text-center dark:border-red-900/60 dark:bg-slate-900">
        <p className="text-sm font-medium text-red-700 dark:text-red-400">{loadError}</p>
        <div className="mt-4 flex justify-center gap-3">
          <Link
            to="/students"
            className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200"
          >
            Back to Students
          </Link>
          <button
            type="button"
            onClick={loadStudent}
            className="rounded-md bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div>
        <Link
          to={`/students/${id}`}
          className="mb-1 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
        >
          <FiArrowLeft className="h-3.5 w-3.5" />
          Back to Student Profile
        </Link>
        <div className="flex flex-wrap items-center gap-2.5">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Edit Student
          </h2>
          <span className="tabular-nums rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {student.studentId}
          </span>
        </div>
      </div>

      <StudentForm
        initialData={student}
        submitLabel="Save Changes"
        submitting={submitting}
        serverError={serverError}
        serverFieldErrors={serverFieldErrors}
        onSubmit={handleSubmit}
        cancelTo={`/students/${id}`}
      />
    </div>
  );
};
