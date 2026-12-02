import { useState } from 'react';
import { FiShield } from 'react-icons/fi';
import { FormField, inputBaseClass } from '../components/common/FormField.jsx';
import { Spinner } from '../components/common/Spinner.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { useToast } from '../hooks/useToast.js';
import { formatDate, getInitials } from '../utils/formatters.js';

export const ProfilePage = () => {
  const { user, saveProfile } = useAuth();
  const toast = useToast();

  const [name, setName] = useState(user?.name || '');
  const [department, setDepartment] = useState(user?.department || '');
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      validationErrors.name = 'Full name must be at least 2 characters.';
    }
    if (department.trim().length > 80) {
      validationErrors.department = 'Department cannot exceed 80 characters.';
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSaving(true);
    try {
      await saveProfile({
        name: name.trim(),
        department: department.trim() || 'Academic Administration',
      });
      toast.success('Profile updated successfully.', 'Profile Saved');
    } catch (error) {
      toast.error(error.message || 'Failed to update profile.');
      if (error.errors) {
        setErrors(error.errors);
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-6 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-blue-700 text-xl font-semibold text-white">
          {getInitials(user?.name)}
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            {user?.name}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">{user?.email}</p>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1 rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
              <FiShield className="h-3 w-3" />
              {user?.role || 'Coordinator'}
            </span>
            <span>Member since {formatDate(user?.createdAt)}</span>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          Profile Details
        </h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Update your display name and academic department.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <FormField id="profile-name" label="Full Name" required error={errors.name}>
            <input
              id="profile-name"
              type="text"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
              }}
              aria-invalid={Boolean(errors.name)}
              className={inputBaseClass(Boolean(errors.name))}
            />
          </FormField>

          <FormField
            id="profile-department"
            label="Department"
            error={errors.department}
          >
            <input
              id="profile-department"
              type="text"
              value={department}
              onChange={(event) => {
                setDepartment(event.target.value);
                if (errors.department)
                  setErrors((prev) => ({ ...prev, department: '' }));
              }}
              aria-invalid={Boolean(errors.department)}
              className={inputBaseClass(Boolean(errors.department))}
            />
          </FormField>

          <div className="sm:col-span-2">
            <FormField
              id="profile-email"
              label="Registered Email"
              helper="Email addresses are fixed for account security."
            >
              <input
                id="profile-email"
                type="email"
                value={user?.email || ''}
                disabled
                className="w-full cursor-not-allowed rounded-md border border-slate-200 bg-slate-100 px-3 py-2 text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400"
              />
            </FormField>
          </div>
        </div>

        <div className="mt-6 flex justify-end border-t border-slate-200 pt-4 dark:border-slate-800">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-md bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 disabled:opacity-60"
          >
            {saving ? <Spinner size="sm" className="border-white/30 border-t-white" /> : null}
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
};
