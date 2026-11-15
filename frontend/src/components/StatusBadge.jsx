import React from 'react';
import { getStatusColor } from '../utils/helpers';
import { useLanguage } from '../context/LanguageContext';

export default function StatusBadge({ status, size = 'sm' }) {
  const { tStatus } = useLanguage();
  const colors = getStatusColor(status);
  const sizeClass = size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-sm px-3 py-1';
  
  return (
    <span className={`inline-flex items-center gap-1 rounded-full font-medium border ${colors.bg} ${colors.text} ${colors.border} ${sizeClass}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
      {tStatus(status)}
    </span>
  );
}
