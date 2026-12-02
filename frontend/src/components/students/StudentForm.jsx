import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FormField, inputBaseClass } from '../common/FormField.jsx';
import { Spinner } from '../common/Spinner.jsx';
import {
  GENDER_OPTIONS,
  STANDARD_COURSES,
  STUDENT_STATUSES,
} from '../../utils/constants.js';
import { formatDateForInput } from '../../utils/formatters.js';
import { validateStudentForm } from '../../utils/validators.js';

const getInitialValues = (initialData) => ({
  fullName: initialData?.fullName || '',
  email: initialData?.email || '',
  mobile: initialData?.mobile || '',
  gender: initialData?.gender || '',
  course: initialData?.course || '',
  enrollmentDate:
    formatDateForInput(initialData?.enrollmentDate) ||
    new Date().toISOString().split('T')[0],
  status: initialData?.status || 'Active',
  address: initialData?.address || '',
});

export const StudentForm = ({
  initialData = null,
  submitLabel = 'Save Student',
  submitting = false,
  serverError = '',
  serverFieldErrors = null,
  onSubmit,
  cancelTo = '/students',
}) => {
  const [form, setForm] = useState(() => getInitialValues(initialData));
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setForm(getInitialValues(initialData));
    }
  }, [initialData]);

  useEffect(() => {
    if (serverFieldErrors) {
      setErrors((prev) => ({ ...prev, ...serverFieldErrors }));
    }
  }, [serverFieldErrors]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateStudentForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSubmit({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      mobile: form.mobile.trim(),
      gender: form.gender,
      course: form.course.trim(),
      enrollmentDate: form.enrollmentDate,
      status: form.status,
      address: form.address.trim(),
    });
  };

  const courseOptions = Array.from(
    new Set(
      initialData?.course
        ? [initialData.course, ...STANDARD_COURSES]
        : STANDARD_COURSES
    )
  );

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
    >
      {serverError ? (
        <div
          role="alert"
          className="mb-5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-300"
        >
          {serverError}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <FormField id="student-fullName" label="Full Name" required error={errors.fullName}>
          <input
            id="student-fullName"
            name="fullName"
            type="text"
            value={form.fullName}
            onChange={handleChange}
            placeholder="e.g., Aarav Patel"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'student-fullName-error' : undefined}
            className={inputBaseClass(Boolean(errors.fullName))}
          />
        </FormField>

        <FormField id="student-email" label="Email Address" required error={errors.email}>
          <input
            id="student-email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="e.g., aarav.patel@student.edu"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'student-email-error' : undefined}
            className={inputBaseClass(Boolean(errors.email))}
          />
        </FormField>

        <FormField id="student-mobile" label="Mobile Number" required error={errors.mobile}>
          <input
            id="student-mobile"
            name="mobile"
            type="tel"
            value={form.mobile}
            onChange={handleChange}
            placeholder="e.g., +91 9876543210"
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={errors.mobile ? 'student-mobile-error' : undefined}
            className={inputBaseClass(Boolean(errors.mobile))}
          />
        </FormField>

        <FormField id="student-gender" label="Gender" required error={errors.gender}>
          <select
            id="student-gender"
            name="gender"
            value={form.gender}
            onChange={handleChange}
            aria-invalid={Boolean(errors.gender)}
            aria-describedby={errors.gender ? 'student-gender-error' : undefined}
            className={inputBaseClass(Boolean(errors.gender))}
          >
            <option value="">Select gender</option>
            {GENDER_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </FormField>

        <FormField id="student-course" label="Course / Program" required error={errors.course}>
          <select
            id="student-course"
            name="course"
            value={form.course}
            onChange={handleChange}
            aria-invalid={Boolean(errors.course)}
            aria-describedby={errors.course ? 'student-course-error' : undefined}
            className={inputBaseClass(Boolean(errors.course))}
          >
            <option value="">Select course</option>
            {courseOptions.map((course) => (
              <option key={course} value={course}>
                {course}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="student-enrollmentDate"
          label="Enrollment Date"
          required
          error={errors.enrollmentDate}
        >
          <input
            id="student-enrollmentDate"
            name="enrollmentDate"
            type="date"
            value={form.enrollmentDate}
            onChange={handleChange}
            aria-invalid={Boolean(errors.enrollmentDate)}
            aria-describedby={
              errors.enrollmentDate ? 'student-enrollmentDate-error' : undefined
            }
            className={inputBaseClass(Boolean(errors.enrollmentDate))}
          />
        </FormField>

        <FormField id="student-status" label="Enrollment Status" required error={errors.status}>
          <select
            id="student-status"
            name="status"
            value={form.status}
            onChange={handleChange}
            aria-invalid={Boolean(errors.status)}
            aria-describedby={errors.status ? 'student-status-error' : undefined}
            className={inputBaseClass(Boolean(errors.status))}
          >
            {STUDENT_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </FormField>

        <div className="md:col-span-2">
          <FormField id="student-address" label="Residential Address" required error={errors.address}>
            <textarea
              id="student-address"
              name="address"
              rows={3}
              value={form.address}
              onChange={handleChange}
              placeholder="Street address, city, state, postal code"
              aria-invalid={Boolean(errors.address)}
              aria-describedby={errors.address ? 'student-address-error' : undefined}
              className={inputBaseClass(Boolean(errors.address))}
            />
          </FormField>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
        <Link
          to={cancelTo}
          className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-md bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? <Spinner size="sm" className="border-white/30 border-t-white" /> : null}
          {submitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
};
