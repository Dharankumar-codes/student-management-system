export const STANDARD_COURSES = [
  'B.Tech Computer Science',
  'B.Tech Information Technology',
  'BCA',
  'MCA',
  'B.Sc Data Science',
  'MBA',
  'B.Com',
  'B.Tech Electronics',
];

export const STUDENT_STATUSES = ['Active', 'Inactive'];

export const GENDER_OPTIONS = ['Male', 'Female', 'Other', 'Prefer not to say'];

export const SORT_OPTIONS = [
  { label: 'Newest Added', sortBy: 'createdAt', sortOrder: 'desc' },
  { label: 'Oldest Added', sortBy: 'createdAt', sortOrder: 'asc' },
  { label: 'Name (A–Z)', sortBy: 'fullName', sortOrder: 'asc' },
  { label: 'Name (Z–A)', sortBy: 'fullName', sortOrder: 'desc' },
  { label: 'Enrollment Date (Latest)', sortBy: 'enrollmentDate', sortOrder: 'desc' },
  { label: 'Enrollment Date (Earliest)', sortBy: 'enrollmentDate', sortOrder: 'asc' },
  { label: 'Student ID (Ascending)', sortBy: 'studentId', sortOrder: 'asc' },
];
