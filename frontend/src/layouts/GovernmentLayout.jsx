import React from 'react';
import { Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Map,
  Sparkles,
  Users,
  BarChart3,
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import LanguageSelector from '../components/LanguageSelector';
import ProfileDropdown from '../components/ProfileDropdown';
import { useLanguage } from '../context/LanguageContext';

const governmentLinks = [
  { path: '/government/dashboard', label: 'Dashboard', labelKey: 'nav.dashboard', icon: LayoutDashboard },
  { path: '/government/complaints', label: 'View Complaints', labelKey: 'viewComplaints.title', icon: FileText },
  { path: '/government/map', label: 'Village Map', labelKey: 'villageMap.title', icon: Map },
  { path: '/government/ai-insights', label: 'AI Insights', labelKey: 'nav.aiInsights', icon: Sparkles },
  { path: '/government/teams', label: 'Government Teams', labelKey: 'govTeams.title', icon: Users },
  { path: '/government/analytics', label: 'Analytics & Reports', labelKey: 'analytics.title', icon: BarChart3 },
];

export default function GovernmentLayout() {
  const { t } = useLanguage();

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar links={governmentLinks} title="Officer Portal" titleKey="nav.officialPortal" />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-100 px-4 sm:px-6 py-3 flex items-center justify-between flex-shrink-0 gap-2">
          {/* Left: official badge + portal name */}
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xs uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-green-100 text-green-800 flex-shrink-0">
              {t('common.official', 'Official')}
            </span>
            <h1 className="text-sm font-semibold text-gray-700 hidden sm:block truncate">
              {t('nav.adminPortal', 'Rural Governance Administration Portal')}
            </h1>
          </div>

          {/* Right: language selector + profile dropdown with logout */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <LanguageSelector />
            <ProfileDropdown />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
