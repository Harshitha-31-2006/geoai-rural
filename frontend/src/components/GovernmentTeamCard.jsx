import React from 'react';
import { MapPin, Phone, Mail, Users, CheckCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function GovernmentTeamCard({ team }) {
  const { t, tStatus, tTeam } = useLanguage();
  const locTeam = tTeam ? tTeam(team) : team;

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-800 text-sm leading-tight">{locTeam.name}</h3>
          <p className="text-xs text-green-700 font-medium mt-0.5">{locTeam.department}</p>
        </div>
        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
          locTeam.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
        }`}>
          {tStatus(locTeam.status)}
        </span>
      </div>
      <div className="space-y-1.5 text-xs text-gray-500">
        {locTeam.district && (
          <div className="flex items-center gap-2">
            <MapPin size={12} className="text-green-500 flex-shrink-0" />
            <span>{locTeam.district}{locTeam.area ? ` — ${locTeam.area}` : ''}</span>
          </div>
        )}
        {locTeam.officer && (
          <div className="flex items-center gap-2">
            <Users size={12} className="text-green-500 flex-shrink-0" />
            <span>{locTeam.officer}</span>
          </div>
        )}
        {locTeam.contact && (
          <div className="flex items-center gap-2">
            <Phone size={12} className="text-green-500 flex-shrink-0" />
            <span>{locTeam.contact}</span>
          </div>
        )}
        {locTeam.email && (
          <div className="flex items-center gap-2">
            <Mail size={12} className="text-green-500 flex-shrink-0" />
            <span className="truncate">{locTeam.email}</span>
          </div>
        )}
      </div>
      {(locTeam.assignedComplaintsCount > 0 || locTeam.resolvedComplaintsCount > 0) && (
        <div className="flex gap-4 mt-4 pt-3 border-t border-gray-100">
          <div className="text-center">
            <p className="text-base font-bold text-gray-800">{locTeam.assignedComplaintsCount}</p>
            <p className="text-xs text-gray-400">{t('govTeams.assigned', 'Assigned')}</p>
          </div>
          <div className="text-center">
            <p className="text-base font-bold text-green-700">{locTeam.resolvedComplaintsCount}</p>
            <p className="text-xs text-gray-400">{t('govTeams.resolved', 'Resolved')}</p>
          </div>
        </div>
      )}
      {locTeam.isDemoData && (
        <p className="text-xs text-amber-600 mt-2 pt-2 border-t border-amber-100">
          {t('govTeams.demoDataNotice', '⚠ Demo data for development')}
        </p>
      )}
    </div>
  );
}
