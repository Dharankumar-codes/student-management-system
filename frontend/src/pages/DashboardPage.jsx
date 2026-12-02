import { useCallback, useEffect, useState } from 'react';
import {
  FiArrowRight,
  FiBook,
  FiUserCheck,
  FiUserMinus,
  FiUserPlus,
  FiUsers,
} from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { EmptyState } from '../components/common/EmptyState.jsx';
import { PageLoader } from '../components/common/Spinner.jsx';
import { StatCard } from '../components/common/StatCard.jsx';
import { StatusBadge } from '../components/common/StatusBadge.jsx';
import {
  CourseDistributionChart,
  MonthlyEnrollmentChart,
  StatusDistributionChart,
} from '../components/dashboard/DashboardCharts.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { fetchDashboardStats } from '../services/dashboardService.js';
import { formatDate } from '../utils/formatters.js';

export const DashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadStats = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetchDashboardStats();
      setStats(response.data);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard analytics.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  if (loading) {
    return <PageLoader message="Loading enrollment analytics..." />;
  }

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-white p-6 text-center dark:border-red-900/60 dark:bg-slate-900">
        <p className="text-sm font-medium text-red-700 dark:text-red-400">{error}</p>
        <button
          type="button"
          onClick={loadStats}
          className="mt-4 rounded-md bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
        >
          Retry
        </button>
      </div>
    );
  }

  const summary = stats?.summary || {
    totalStudents: 0,
    activeStudents: 0,
    inactiveStudents: 0,
    totalCourses: 0,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-lg border border-slate-200 bg-white p-5 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Welcome back, {user?.name}
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            {user?.department || 'Academic Administration'} &mdash; Real-time student enrollment overview
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/students"
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            View All Students
          </Link>
          <Link
            to="/students/add"
            className="inline-flex items-center gap-1.5 rounded-md bg-blue-700 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-800"
          >
            <FiUserPlus className="h-4 w-4" />
            Add Student
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Students"
          value={summary.totalStudents}
          subtitle="All enrolled records"
          icon={FiUsers}
        />
        <StatCard
          title="Active Students"
          value={summary.activeStudents}
          subtitle="Currently enrolled"
          icon={FiUserCheck}
          accentClass="bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-900"
        />
        <StatCard
          title="Inactive Students"
          value={summary.inactiveStudents}
          subtitle="On hold or graduated"
          icon={FiUserMinus}
          accentClass="bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700"
        />
        <StatCard
          title="Courses Represented"
          value={summary.totalCourses}
          subtitle="Distinct academic programs"
          icon={FiBook}
          accentClass="bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-900"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <section className="rounded-lg border border-slate-200 bg-white p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Course-wise Student Distribution
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Headcount across active and inactive enrollments
              </p>
            </div>
          </div>
          <CourseDistributionChart data={stats?.courseDistribution || []} />
        </section>

        <section className="rounded-lg border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Enrollment Status Split
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Active vs. inactive student records
            </p>
          </div>
          <StatusDistributionChart data={stats?.statusDistribution || []} />
        </section>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <section className="rounded-lg border border-slate-200 bg-white p-5 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Monthly Enrollments (Last 6 Months)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Based on student enrollment dates
            </p>
          </div>
          <MonthlyEnrollmentChart data={stats?.monthlyEnrollments || []} />
        </section>

        <section className="rounded-lg border border-slate-200 bg-white p-5 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Recent Enrollments
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Latest 5 enrolled students
              </p>
            </div>
            <Link
              to="/students"
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:underline dark:text-blue-400"
            >
              View all
              <FiArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {!stats?.recentEnrollments?.length ? (
            <EmptyState
              title="No students enrolled yet"
              description="Add your first student record to see enrollment trends and recent activity."
              action={
                <Link
                  to="/students/add"
                  className="inline-flex items-center gap-1.5 rounded-md bg-blue-700 px-3.5 py-2 text-xs font-medium text-white hover:bg-blue-800"
                >
                  <FiUserPlus className="h-3.5 w-3.5" />
                  Add First Student
                </Link>
              }
            />
          ) : (
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {stats.recentEnrollments.map((student) => (
                <Link
                  key={student._id}
                  to={`/students/${student._id}`}
                  className="flex items-center justify-between gap-3 py-3 transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                        {student.fullName}
                      </p>
                      <span className="tabular-nums font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {student.studentId}
                      </span>
                    </div>
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                      {student.course} &bull; {formatDate(student.enrollmentDate)}
                    </p>
                  </div>
                  <StatusBadge status={student.status} />
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
