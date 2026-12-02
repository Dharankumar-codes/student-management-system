import Student from '../models/Student.js';
import { ApiError } from '../utils/ApiError.js';
import { generateStudentId } from '../utils/generateStudentId.js';
import { isValidObjectId } from '../utils/validators.js';

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const SORTABLE_FIELDS = new Set([
  'createdAt',
  'enrollmentDate',
  'fullName',
  'studentId',
  'course',
  'status',
]);

export const createStudent = async (userId, studentData) => {
  const duplicate = await Student.findOne({
    createdBy: userId,
    email: studentData.email,
  });

  if (duplicate) {
    throw new ApiError(
      409,
      'A student with this email already exists in your records.'
    );
  }

  const studentId = await generateStudentId();

  const student = await Student.create({
    ...studentData,
    studentId,
    createdBy: userId,
  });

  return student;
};

export const getStudents = async (userId, queryParams) => {
  const {
    search = '',
    course = '',
    status = '',
    sortBy = 'createdAt',
    sortOrder = 'desc',
    page = 1,
    limit = 10,
  } = queryParams;

  const filter = { createdBy: userId };

  if (search && search.trim()) {
    const safeRegex = new RegExp(escapeRegex(search.trim()), 'i');
    filter.$or = [
      { fullName: safeRegex },
      { email: safeRegex },
      { studentId: safeRegex },
    ];
  }

  if (course && course.trim() && course !== 'All') {
    filter.course = course.trim();
  }

  if (status && status.trim() && status !== 'All') {
    filter.status = status.trim();
  }

  const parsedPage = Math.max(1, Number.parseInt(page, 10) || 1);
  const parsedLimit = Math.min(50, Math.max(1, Number.parseInt(limit, 10) || 10));
  const skip = (parsedPage - 1) * parsedLimit;

  const safeSortField = SORTABLE_FIELDS.has(sortBy) ? sortBy : 'createdAt';
  const safeSortDirection = sortOrder === 'asc' ? 1 : -1;

  const [students, total, distinctCourses] = await Promise.all([
    Student.find(filter)
      .sort({ [safeSortField]: safeSortDirection, _id: -1 })
      .skip(skip)
      .limit(parsedLimit),
    Student.countDocuments(filter),
    Student.distinct('course', { createdBy: userId }),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / parsedLimit));

  return {
    students,
    pagination: {
      total,
      page: parsedPage,
      limit: parsedLimit,
      totalPages,
      hasNextPage: parsedPage < totalPages,
      hasPrevPage: parsedPage > 1,
    },
    availableCourses: distinctCourses.sort((a, b) => a.localeCompare(b)),
  };
};

export const getStudentById = async (userId, id) => {
  if (!isValidObjectId(id)) {
    throw new ApiError(400, 'Invalid student identifier.');
  }

  const student = await Student.findOne({ _id: id, createdBy: userId });
  if (!student) {
    throw new ApiError(404, 'Student record not found.');
  }

  return student;
};

export const updateStudent = async (userId, id, updateData) => {
  if (!isValidObjectId(id)) {
    throw new ApiError(400, 'Invalid student identifier.');
  }

  if (updateData.email) {
    const existingWithEmail = await Student.findOne({
      createdBy: userId,
      email: updateData.email,
      _id: { $ne: id },
    });

    if (existingWithEmail) {
      throw new ApiError(
        409,
        'Another student in your records already uses this email address.'
      );
    }
  }

  const updated = await Student.findOneAndUpdate(
    { _id: id, createdBy: userId },
    updateData,
    { returnDocument: 'after', runValidators: true }
  );

  if (!updated) {
    throw new ApiError(404, 'Student record not found.');
  }

  return updated;
};

export const deleteStudent = async (userId, id) => {
  if (!isValidObjectId(id)) {
    throw new ApiError(400, 'Invalid student identifier.');
  }

  const deleted = await Student.findOneAndDelete({ _id: id, createdBy: userId });
  if (!deleted) {
    throw new ApiError(404, 'Student record not found.');
  }

  return deleted;
};
