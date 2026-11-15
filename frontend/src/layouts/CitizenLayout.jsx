import React, { useState, useRef, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, FileText, BookOpen, Menu, X } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import LanguageSelector from '../components/LanguageSelector';
import ProfileDropdown from '../components/ProfileDropdown';
import { useLanguage } from '../context/LanguageContext';

const citizenLinks = [
  { path: '/citizen/dashboard', label: 'Dashboard', labelKey: 'nav.dashboard', icon: LayoutDashboard },
  { path: '/citizen/submit', label: 'Submit Complaint', labelKey: 'citizenDashboard.submitNew', icon: PlusCircle },
  { path: '/citizen/complaints', label: 'My Complaints', labelKey: 'citizenDashboard.quickTrackTitle', icon: FileText },
  { path: '/citizen/schemes', label: 'Scheme Monitoring', labelKey: 'citizenDashboard.quickSchemesTitle', icon: BookOpen },
];

export default function CitizenLayout() {
  const [navOpen, setNavOpen] = useState(false);
  const navRef = useRef(null);
  const location = useLocation();
  const { t } = useLanguage();

  // Close nav dropdown when clicking outside or pressing Escape
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setNavOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setNavOpen(false);
    };
    if (navOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [navOpen]);

  // Close nav when route changes
  useEffect(() => {
    setNavOpen(false);
  }, [location.pathname]);

  const isActive = (path) =>
    location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar links={citizenLinks} title="Citizen Portal" titleKey="nav.citizenPortal" />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-100 px-4 sm:px-6 py-3 flex items-center justify-between flex-shrink-0 gap-2">
          {/* Left: portal title */}
          <h1 className="text-sm font-semibold text-gray-700 truncate">
            {t('nav.citizenPortal', 'Citizen Portal')}
          </h1>

          {/* Right: language selector + hamburger nav menu + profile */}
          <div className="flex items-center gap-2">
            <LanguageSelector />

            {/* ── Hamburger navigation menu ── */}
            <div className="relative" ref={navRef}>
              <button
                type="button"
                onClick={() => setNavOpen((prev) => !prev)}
                aria-expanded={navOpen}
                aria-haspopup="true"
                aria-label={navOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="flex items-center justify-center w-8 h-8 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500/20"
              >
                {navOpen ? <X size={18} /> : <Menu size={18} />}
              </button>

              {navOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                  <p className="px-4 py-1.5 text-[10px] uppercase font-bold tracking-wider text-gray-400">
                    {t('nav.citizenPortal', 'Citizen Portal')}
                  </p>
                  {citizenLinks.map((item) => {
                    const Icon = item.icon;
                    const label = t(item.labelKey, item.label);
                    const active = isActive(item.path);
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setNavOpen(false)}
                        className={`flex items-center gap-2.5 px-4 py-2 text-sm font-medium transition-colors ${
                          active
                            ? 'text-green-800 bg-green-50'
                            : 'text-gray-700 hover:bg-green-50 hover:text-green-800'
                        }`}
                      >
                        <Icon
                          size={15}
                          className={active ? 'text-green-700' : 'text-gray-400'}
                        />
                        {label}
                        {active && (
                          <span className="ml-auto w-1.5 h-1.5 rounded-full bg-green-600" />
                        )}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* ── Profile dropdown with logout ── */}
            <ProfileDropdown />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
