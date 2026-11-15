import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { getCategoryIcon, truncateText, formatDate } from '../utils/helpers';
import { useLanguage } from '../context/LanguageContext';

export default function ComplaintTable({ complaints = [], onRowClick, loading, emptyMessage }) {
  const { t, tCategory, tComplaintDesc, tDistrict } = useLanguage();
  const [page, setPage] = useState(1);
  const perPage = 10;
  const total = complaints.length;
  const pages = Math.ceil(total / perPage);
  const paginated = complaints.slice((page - 1) * perPage, page * perPage);

  if (loading) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="animate-pulse">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex items-center gap-4 px-6 py-4 border-b border-gray-50">
              <div className="h-4 bg-gray-100 rounded w-24" />
              <div className="h-4 bg-gray-100 rounded w-32" />
              <div className="h-4 bg-gray-100 rounded w-48 flex-1" />
              <div className="h-4 bg-gray-100 rounded w-20" />
              <div className="h-6 bg-gray-100 rounded-full w-20" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!complaints.length) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 py-16 text-center">
        <div className="text-4xl mb-3">📋</div>
        <p className="text-gray-500 text-sm">{emptyMessage || t('common.noData')}</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-green-50 border-b border-green-100">
            <tr>
              <th className="text-left px-4 py-3 text-xs font-semibold text-green-800 uppercase tracking-wide">
                {t('viewComplaints.idCol', 'ID')}
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-green-800 uppercase tracking-wide">
                {t('viewComplaints.catCol', 'Category')}
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-green-800 uppercase tracking-wide hidden md:table-cell">
                {t('viewComplaints.descCol', 'Description')}
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-green-800 uppercase tracking-wide hidden lg:table-cell">
                {t('common.district', 'District')}
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-green-800 uppercase tracking-wide hidden lg:table-cell">
                {t('common.date', 'Date')}
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-green-800 uppercase tracking-wide">
                {t('common.status', 'Status')}
              </th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {paginated.map((c) => (
              <tr key={c._id} className="table-row-hover transition-colors">
                <td className="px-4 py-3 font-mono text-xs text-green-700 whitespace-nowrap">{c.complaintId}</td>
                <td className="px-4 py-3">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-gray-700">
                    {getCategoryIcon(c.category)} {tCategory(c.category)}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-gray-500 hidden md:table-cell max-w-xs">
                  {truncateText(tComplaintDesc ? tComplaintDesc(c.description) : c.description, 60)}
                </td>
                <td className="px-4 py-3 text-xs text-gray-600 hidden lg:table-cell">
                  {tDistrict ? tDistrict(c.district) : c.district}
                </td>
                <td className="px-4 py-3 text-xs text-gray-400 hidden lg:table-cell whitespace-nowrap">{formatDate(c.date || c.createdAt)}</td>
                <td className="px-4 py-3"><StatusBadge status={c.status} /></td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => onRowClick && onRowClick(c)}
                    className="flex items-center gap-1 text-xs text-green-600 hover:text-green-800 font-medium whitespace-nowrap"
                  >
                    <Eye size={13} /> {t('common.details', 'View')}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pages > 1 && (
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100 bg-gray-50">
          <p className="text-xs text-gray-500">
            {t('viewComplaints.showingText', 'Showing')} {(page - 1) * perPage + 1}–{Math.min(page * perPage, total)} {t('viewComplaints.ofText', 'of')} {total}
          </p>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}
              className="p-1.5 rounded text-gray-400 hover:text-gray-600 disabled:opacity-40">
              <ChevronLeft size={15} />
            </button>
            <span className="text-xs text-gray-600 px-2">{page} / {pages}</span>
            <button onClick={() => setPage((p) => Math.min(pages, p + 1))} disabled={page === pages}
              className="p-1.5 rounded text-gray-400 hover:text-gray-600 disabled:opacity-40">
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
