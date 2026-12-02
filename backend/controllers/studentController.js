import * as studentService from '../services/studentService.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { validateStudentInput } from '../utils/validators.js';

export const createStudent = asyncHandler(async (req, res) => {
  const { isValid, errors, data } = validateStudentInput(req.body);
  if (!isValid) {
    throw new ApiError(400, 'Please fix the validation errors in the student form.', errors);
  }

  const student = await studentService.createStudent(req.user._id, data);

  res.status(201).json({
    success: true,
    message: 'Student record created successfully.',
    data: { student },
  });
});

export const getStudents = asyncHandler(async (req, res) => {
  const result = await studentService.getStudents(req.user._id, req.query);

  res.status(200).json({
    success: true,
    data: result,
  });
});

export const getStudentById = asyncHandler(async (req, res) => {
  const student = await studentService.getStudentById(req.user._id, req.params.id);

  res.status(200).json({
    success: true,
    data: { student },
  });
});

export const updateStudent = asyncHandler(async (req, res) => {
  const { isValid, errors, data } = validateStudentInput(req.body, {
    isPartial: false,
  });

  if (!isValid) {
    throw new ApiError(400, 'Please fix the validation errors in the student form.', errors);
  }

  const student = await studentService.updateStudent(
    req.user._id,
    req.params.id,
    data
  );

  res.status(200).json({
    success: true,
    message: 'Student record updated successfully.',
    data: { student },
  });
});

export const deleteStudent = asyncHandler(async (req, res) => {
  await studentService.deleteStudent(req.user._id, req.params.id);

  res.status(200).json({
    success: true,
    message: 'Student record deleted successfully.',
  });
});
