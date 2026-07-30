import api from './api.js';

export const getUsersRequest = (search = '') => api.get('/users', { params: search ? { search } : {} });
export const getUserRequest = (userId) => api.get(`/users/${userId}`);
export const updateProfileRequest = (payload) => api.patch('/users/profile', payload);
