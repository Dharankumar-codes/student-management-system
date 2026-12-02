import { apiRequest } from './apiClient.js';

export const fetchStudents = (queryParams) =>
  apiRequest('/students', { params: queryParams });

export const fetchStudentById = (id) => apiRequest(`/students/${id}`);

export const createStudent = (studentData) =>
  apiRequest('/students', {
    method: 'POST',
    body: studentData,
  });

export const updateStudent = (id, studentData) =>
  apiRequest(`/students/${id}`, {
    method: 'PUT',
    body: studentData,
  });

export const deleteStudent = (id) =>
  apiRequest(`/students/${id}`, {
    method: 'DELETE',
  });
