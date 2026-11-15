import React from 'react';
import LoadingSpinner from './LoadingSpinner';

export default function ChartCard({ title, subtitle, children, loading, action }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-gray-800">{title}</h3>
          {subtitle && <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p>}
        </div>
        {action && <div>{action}</div>}
      </div>
      {loading ? <div className="h-48 flex items-center justify-center"><LoadingSpinner /></div> : children}
    </div>
  );
}
