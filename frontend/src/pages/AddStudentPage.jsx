import { useState } from 'react';
import { FiArrowLeft } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import { StudentForm } from '../components/students/StudentForm.jsx';
import { useToast } from '../hooks/useToast.js';
import { createStudent } from '../services/studentService.js';

export const AddStudentPage = () => {
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [serverFieldErrors, setServerFieldErrors] = useState(null);

  const navigate = useNavigate();
  const toast = useToast();

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    setServerError('');
    setServerFieldErrors(null);

    try {
      const response = await createStudent(payload);
      const created = response.data.student;
      toast.success(
        `${created.fullName} enrolled with ID ${created.studentId}.`,
        'Student Added'
      );
      navigate(`/students/${created._id}`, { replace: true });
    } catch (error) {
      setServerError(error.message || 'Unable to create student record.');
      if (error.errors) {
        setServerFieldErrors(error.errors);
      }
      toast.error(error.message || 'Failed to add student.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <Link
            to="/students"
            className="mb-1 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
          >
            <FiArrowLeft className="h-3.5 w-3.5" />
            Back to Students
          </Link>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Enroll New Student
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            A unique Student ID will be generated automatically upon submission.
          </p>
        </div>
      </div>

      <StudentForm
        submitLabel="Create Student Record"
        submitting={submitting}
        serverError={serverError}
        serverFieldErrors={serverFieldErrors}
        onSubmit={handleSubmit}
        cancelTo="/students"
      />
    </div>
  );
};
