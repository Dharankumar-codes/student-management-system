import mongoose from 'mongoose';
import Student from '../models/Student.js';

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const buildLastSixMonthsTimeline = (monthlyRows) => {
  const countsByKey = new Map(
    monthlyRows.map((row) => [
      `${row._id.year}-${String(row._id.month).padStart(2, '0')}`,
      row.count,
    ])
  );

  const now = new Date();
  const timeline = [];

  for (let offset = 5; offset >= 0; offset -= 1) {
    const date = new Date(now.getFullYear(), now.getMonth() - offset, 1);
    const year = date.getFullYear();
    const monthIndex = date.getMonth();
    const key = `${year}-${String(monthIndex + 1).padStart(2, '0')}`;

    timeline.push({
      month: `${MONTH_NAMES[monthIndex]} ${String(year).slice(-2)}`,
      enrollments: countsByKey.get(key) || 0,
    });
  }

  return timeline;
};

export const getDashboardStats = async (userId) => {
  const ownerObjectId = new mongoose.Types.ObjectId(userId);

  const [aggregationResult, recentEnrollments] = await Promise.all([
    Student.aggregate([
      { $match: { createdBy: ownerObjectId } },
      {
        $facet: {
          overview: [
            {
              $group: {
                _id: null,
                totalStudents: { $sum: 1 },
                activeStudents: {
                  $sum: { $cond: [{ $eq: ['$status', 'Active'] }, 1, 0] },
                },
                inactiveStudents: {
                  $sum: { $cond: [{ $eq: ['$status', 'Inactive'] }, 1, 0] },
                },
                courses: { $addToSet: '$course' },
              },
            },
          ],
          courseDistribution: [
            {
              $group: {
                _id: '$course',
                count: { $sum: 1 },
              },
            },
            { $sort: { count: -1, _id: 1 } },
          ],
          monthlyEnrollments: [
            {
              $group: {
                _id: {
                  year: { $year: '$enrollmentDate' },
                  month: { $month: '$enrollmentDate' },
                },
                count: { $sum: 1 },
              },
            },
            { $sort: { '_id.year': 1, '_id.month': 1 } },
          ],
        },
      },
    ]),
    Student.find({ createdBy: ownerObjectId })
      .sort({ enrollmentDate: -1, createdAt: -1 })
      .limit(5)
      .select('studentId fullName email course status enrollmentDate'),
  ]);

  const facets = aggregationResult[0] || {};
  const overview = facets.overview?.[0] || {
    totalStudents: 0,
    activeStudents: 0,
    inactiveStudents: 0,
    courses: [],
  };

  const courseDistribution = (facets.courseDistribution || []).map((item) => ({
    course: item._id,
    students: item.count,
  }));

  const statusDistribution = [
    { name: 'Active', value: overview.activeStudents },
    { name: 'Inactive', value: overview.inactiveStudents },
  ];

  const monthlyEnrollments = buildLastSixMonthsTimeline(
    facets.monthlyEnrollments || []
  );

  return {
    summary: {
      totalStudents: overview.totalStudents,
      activeStudents: overview.activeStudents,
      inactiveStudents: overview.inactiveStudents,
      totalCourses: overview.courses.length,
    },
    courseDistribution,
    statusDistribution,
    monthlyEnrollments,
    recentEnrollments,
  };
};
