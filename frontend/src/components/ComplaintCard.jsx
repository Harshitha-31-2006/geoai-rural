import React from 'react';
import { MapPin, Calendar, ChevronRight } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { getCategoryIcon, truncateText, formatDate } from '../utils/helpers';
import { useLanguage } from '../context/LanguageContext';

export default function ComplaintCard({ complaint, onClick }) {
  const { tCategory, tComplaintDesc, tDistrict, tLocation } = useLanguage();

  const desc = tComplaintDesc ? tComplaintDesc(complaint.description) : complaint.description;
  const dist = tDistrict ? tDistrict(complaint.district) : complaint.district;
  const mandal = tLocation ? tLocation(complaint.mandal) : complaint.mandal;

  return (
    <div
      onClick={() => onClick && onClick(complaint)}
      className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 hover:shadow-md transition-shadow cursor-pointer group"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">{getCategoryIcon(complaint.category)}</span>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              {tCategory(complaint.category)}
            </span>
            <StatusBadge status={complaint.status} />
          </div>
          <p className="text-xs text-green-700 font-mono mb-1">{complaint.complaintId}</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-2">{truncateText(desc, 100)}</p>
          <div className="flex items-center gap-3 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <MapPin size={11} /> {dist}{mandal ? `, ${mandal}` : ''}
            </span>
            <span className="flex items-center gap-1">
              <Calendar size={11} /> {formatDate(complaint.date || complaint.createdAt)}
            </span>
          </div>
        </div>
        <ChevronRight size={16} className="text-gray-300 group-hover:text-green-500 flex-shrink-0 mt-1 transition-colors" />
      </div>
    </div>
  );
}
