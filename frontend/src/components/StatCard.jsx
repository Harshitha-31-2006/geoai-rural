import React from 'react';
import LoadingSpinner from './LoadingSpinner';
import { useLanguage } from '../context/LanguageContext';

export default function StatCard({ title, value, icon: Icon, subtitle, onClick, loading, color = 'green' }) {
  const { t } = useLanguage();
  const colorMap = {
    green: { bg: 'bg-green-50', icon: 'bg-green-100 text-green-700', value: 'text-green-900' },
    blue: { bg: 'bg-blue-50', icon: 'bg-blue-100 text-blue-700', value: 'text-blue-900' },
    amber: { bg: 'bg-amber-50', icon: 'bg-amber-100 text-amber-700', value: 'text-amber-900' },
    red: { bg: 'bg-red-50', icon: 'bg-red-100 text-red-700', value: 'text-red-900' },
    purple: { bg: 'bg-purple-50', icon: 'bg-purple-100 text-purple-700', value: 'text-purple-900' },
  };
  const c = colorMap[color] || colorMap.green;

  return (
    <div
      onClick={onClick}
      className={`stat-card bg-white rounded-xl border border-gray-100 shadow-sm p-5 ${onClick ? 'cursor-pointer' : ''}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">{title}</p>
          {loading ? (
            <div className="h-8 w-16 bg-gray-100 animate-pulse rounded-lg mt-1" />
          ) : (
            <p className={`text-3xl font-bold ${c.value}`}>{value ?? 0}</p>
          )}
          {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
        </div>
        {Icon && (
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${c.icon}`}>
            <Icon size={20} />
          </div>
        )}
      </div>
      {onClick && (
        <p className="text-xs text-green-600 mt-3 font-medium">
          {t('impact.clickToView', 'Click to view details →')}
        </p>
      )}
    </div>
  );
}
