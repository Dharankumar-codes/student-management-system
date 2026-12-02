const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_REGEX = /^[+]?[\d\s()-]{10,15}$/;

export const validateLoginForm = ({ email, password }) => {
  const errors = {};
  if (!email.trim() || !EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (!password) {
    errors.password = 'Password is required.';
  }
  return errors;
};

export const validateRegisterForm = ({
  name,
  email,
  department,
  password,
  confirmPassword,
}) => {
  const errors = {};
  if (!name.trim() || name.trim().length < 2) {
    errors.name = 'Full name must be at least 2 characters.';
  }
  if (!email.trim() || !EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (department && department.trim().length > 80) {
    errors.department = 'Department cannot exceed 80 characters.';
  }
  if (!password || password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }
  if (password !== confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  return errors;
};

export const validateStudentForm = (form) => {
  const errors = {};

  if (!form.fullName?.trim() || form.fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  if (!form.email?.trim() || !EMAIL_REGEX.test(form.email.trim())) {
    errors.email = 'Enter a valid student email address.';
  }

  const digitsOnly = (form.mobile || '').replace(/\D/g, '');
  if (
    !form.mobile?.trim() ||
    !MOBILE_REGEX.test(form.mobile.trim()) ||
    digitsOnly.length < 10 ||
    digitsOnly.length > 15
  ) {
    errors.mobile = 'Enter a valid mobile number (10–15 digits).';
  }

  if (!form.gender) {
    errors.gender = 'Please select a gender.';
  }

  if (!form.course?.trim() || form.course.trim().length < 2) {
    errors.course = 'Please select or enter a course.';
  }

  if (!form.enrollmentDate) {
    errors.enrollmentDate = 'Enrollment date is required.';
  }

  if (!form.status) {
    errors.status = 'Enrollment status is required.';
  }

  if (!form.address?.trim() || form.address.trim().length < 5) {
    errors.address = 'Address must be at least 5 characters.';
  }

  return errors;
};
