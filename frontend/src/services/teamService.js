import api from './api';
export const teamService = {
  getAll: (params) => api.get('/government-teams', { params }),
  create: (data) => api.post('/government-teams', data),
  getById: (id) => api.get(`/government-teams/${id}`),
  update: (id, data) => api.put(`/government-teams/${id}`, data),
};
export default teamService;
