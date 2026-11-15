import api from './api';
export const dashboardService = {
  getGovernment: () => api.get('/dashboard/government'),
  getCitizen: () => api.get('/dashboard/citizen'),
  getPlatformStats: () => api.get('/dashboard/stats'),
};
export default dashboardService;
