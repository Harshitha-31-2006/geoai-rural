export const formatDate = (date) => {
  if (!date) return 'N/A';
  return new Date(date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

export const formatTime = (time) => {
  if (!time) return '';
  return time;
};

export const formatDateTime = (date) => {
  if (!date) return 'N/A';
  return new Date(date).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
};

export const getStatusColor = (status) => {
  switch (status) {
    case 'Pending': return { bg: 'bg-amber-100', text: 'text-amber-800', border: 'border-amber-300', dot: 'bg-amber-500' };
    case 'In Progress': return { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-300', dot: 'bg-blue-500' };
    case 'Resolved': return { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-300', dot: 'bg-green-500' };
    default: return { bg: 'bg-gray-100', text: 'text-gray-700', border: 'border-gray-300', dot: 'bg-gray-400' };
  }
};

export const getCategoryIcon = (category) => {
  const icons = {
    'Water Supply': '💧', 'Road Problems': '🛣️', 'Sanitation & Drainage': '🚿',
    'Electricity': '⚡', 'Healthcare': '🏥', 'Education': '🏫',
    'Public Issues': '🏛️', 'Other': '📋',
  };
  return icons[category] || '📋';
};

export const getCategoryColor = (category) => {
  const colors = {
    'Water Supply': '#3b82f6', 'Road Problems': '#f59e0b', 'Sanitation & Drainage': '#8b5cf6',
    'Electricity': '#eab308', 'Healthcare': '#ef4444', 'Education': '#10b981',
    'Public Issues': '#6366f1', 'Other': '#6b7280',
  };
  return colors[category] || '#6b7280';
};

export const truncateText = (text, length = 80) => {
  if (!text) return '';
  return text.length > length ? text.substring(0, length) + '...' : text;
};

export const maskAadhaar = (aadhaar) => {
  if (!aadhaar || aadhaar.length < 4) return '****';
  return 'XXXX-XXXX-' + aadhaar.slice(-4);
};

export const groupByDistrict = (complaints) => {
  return complaints.reduce((acc, c) => {
    const d = c.district || 'Unknown';
    if (!acc[d]) acc[d] = [];
    acc[d].push(c);
    return acc;
  }, {});
};

export const debounce = (fn, delay) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};
