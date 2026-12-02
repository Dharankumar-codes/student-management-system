import { apiRequest } from './apiClient.js';

export const registerAccount = (formData) =>
  apiRequest('/auth/register', {
    method: 'POST',
    body: formData,
    skipUnauthorizedCallback: true,
  });

export const loginAccount = (credentials) =>
  apiRequest('/auth/login', {
    method: 'POST',
    body: credentials,
    skipUnauthorizedCallback: true,
  });

export const logoutAccount = () =>
  apiRequest('/auth/logout', {
    method: 'POST',
    skipUnauthorizedCallback: true,
  });

export const fetchProfile = () =>
  apiRequest('/auth/profile', {
    skipUnauthorizedCallback: true,
  });

export const updateProfile = (profileData) =>
  apiRequest('/auth/profile', {
    method: 'PUT',
    body: profileData,
  });
