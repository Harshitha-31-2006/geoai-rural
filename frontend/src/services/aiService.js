import api from './api';

export const aiService = {
  getComplaintInsight: (complaintId, language) => {
    const lang = language || localStorage.getItem('geoai_lang') || 'en';
    return api.post('/ai/complaint-insight', { complaintId, language: lang });
  },
  getCategoryInsights: (params = {}) => {
    const lang = params.language || localStorage.getItem('geoai_lang') || 'en';
    return api.get('/ai/insights', { params: { ...params, language: lang } });
  },
  askQuestion: (question, context = {}, language) => {
    const lang = language || localStorage.getItem('geoai_lang') || 'en';
    return api.post('/ai/ask', { question, context, language: lang });
  },
};

export default aiService;
