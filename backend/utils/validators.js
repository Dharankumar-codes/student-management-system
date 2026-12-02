import mongoose from 'mongoose';

export const ALLOWED_GENDERS = ['Male', 'Female', 'Other', 'Prefer not to say'];
export const ALLOWED_STATUSES = ['Active', 'Inactive'];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_REGEX = /^[+]?[\d\s()-]{10,15}$/;

export const sanitizeText = (value) => {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/\s+/g, ' ');
};

export const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

export const validateRegisterInput = ({ name, email, password, department }) => {
  const errors = {};
  const cleanName = sanitizeText(name);
  const cleanEmail = sanitizeText(email).toLowerCase();
  const cleanDepartment = sanitizeText(department);

  if (!cleanName || cleanName.length < 2 || cleanName.length > 60) {
    errors.name = 'Full name must be between 2 and 60 characters.';
  }

  if (!cleanEmail || !EMAIL_REGEX.test(cleanEmail)) {
    errors.email = 'Please provide a valid email address.';
  }

  if (typeof password !== 'string' || password.length < 6 || password.length > 72) {
    errors.password = 'Password must be between 6 and 72 characters.';
  }

  if (cleanDepartment && cleanDepartment.length > 80) {
    errors.department = 'Department cannot exceed 80 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    data: {
      name: cleanName,
      email: cleanEmail,
      password,
      department: cleanDepartment || 'Academic Administration',
    },
  };
};

export const validateLoginInput = ({ email, password }) => {
  const errors = {};
  const cleanEmail = sanitizeText(email).toLowerCase();

  if (!cleanEmail || !EMAIL_REGEX.test(cleanEmail)) {
    errors.email = 'Please provide a valid email address.';
  }

  if (typeof password !== 'string' || password.length === 0) {
    errors.password = 'Password is required.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    data: {
      email: cleanEmail,
      password,
    },
  };
};

export const validateProfileUpdateInput = ({ name, department }) => {
  const errors = {};
  const cleanName = sanitizeText(name);
  const cleanDepartment = sanitizeText(department);

  if (!cleanName || cleanName.length < 2 || cleanName.length > 60) {
    errors.name = 'Full name must be between 2 and 60 characters.';
  }

  if (cleanDepartment && cleanDepartment.length > 80) {
    errors.department = 'Department cannot exceed 80 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    data: {
      name: cleanName,
      department: cleanDepartment || 'Academic Administration',
    },
  };
};

export const validateStudentInput = (payload, { isPartial = false } = {}) => {
  const errors = {};
  const data = {};

  if (!isPartial || payload.fullName !== undefined) {
    const fullName = sanitizeText(payload.fullName);
    if (!fullName || fullName.length < 2 || fullName.length > 80) {
      errors.fullName = 'Student full name must be between 2 and 80 characters.';
    } else {
      data.fullName = fullName;
    }
  }

  if (!isPartial || payload.email !== undefined) {
    const email = sanitizeText(payload.email).toLowerCase();
    if (!email || !EMAIL_REGEX.test(email)) {
      errors.email = 'Please provide a valid student email address.';
    } else {
      data.email = email;
    }
  }

  if (!isPartial || payload.mobile !== undefined) {
    const mobile = sanitizeText(payload.mobile);
    const digitsOnly = mobile.replace(/\D/g, '');
    if (!mobile || !MOBILE_REGEX.test(mobile) || digitsOnly.length < 10 || digitsOnly.length > 15) {
      errors.mobile = 'Mobile number must contain 10 to 15 digits.';
    } else {
      data.mobile = mobile;
    }
  }

  if (!isPartial || payload.gender !== undefined) {
    const gender = sanitizeText(payload.gender);
    if (!ALLOWED_GENDERS.includes(gender)) {
      errors.gender = `Gender must be one of: ${ALLOWED_GENDERS.join(', ')}.`;
    } else {
      data.gender = gender;
    }
  }

  if (!isPartial || payload.course !== undefined) {
    const course = sanitizeText(payload.course);
    if (!course || course.length < 2 || course.length > 80) {
      errors.course = 'Course name must be between 2 and 80 characters.';
    } else {
      data.course = course;
    }
  }

  if (!isPartial || payload.enrollmentDate !== undefined) {
    const rawDate = payload.enrollmentDate;
    const parsed = rawDate ? new Date(rawDate) : null;
    if (!parsed || Number.isNaN(parsed.getTime())) {
      errors.enrollmentDate = 'Please provide a valid enrollment date.';
    } else {
      data.enrollmentDate = parsed;
    }
  }

  if (!isPartial || payload.status !== undefined) {
    const status = sanitizeText(payload.status) || 'Active';
    if (!ALLOWED_STATUSES.includes(status)) {
      errors.status = `Status must be either Active or Inactive.`;
    } else {
      data.status = status;
    }
  }

  if (!isPartial || payload.address !== undefined) {
    const address = sanitizeText(payload.address);
    if (!address || address.length < 5 || address.length > 250) {
      errors.address = 'Address must be between 5 and 250 characters.';
    } else {
      data.address = address;
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    data,
  };
};
