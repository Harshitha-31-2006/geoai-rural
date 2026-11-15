import api from './api';
export const analyticsService = {
  getCategories: (params) => api.get('/analytics/categories', { params }),
  getDistricts: (params) => api.get('/analytics/districts', { params }),
  getTrends: (params) => api.get('/analytics/trends', { params }),
};
export default analyticsService;
