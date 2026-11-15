import api from './api';

export const complaintService = {
  create: (data) => api.post('/complaints', data),
  getAll: (params) => api.get('/complaints', { params }),
  getMy: (params) => api.get('/complaints/my', { params }),
  getById: (id) => api.get(`/complaints/${id}`),
  updateStatus: (id, data) => api.patch(`/complaints/${id}/status`, data),
  like: (id) => api.patch(`/complaints/${id}/like`),
  addReply: (id, message) => api.post(`/complaints/${id}/replies`, { message }),
  getReplies: (id) => api.get(`/complaints/${id}/replies`),
};

export default complaintService;
