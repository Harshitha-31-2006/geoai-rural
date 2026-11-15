import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, ChevronDown, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export default function ProfileDropdown() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { user, role, logout } = useAuth();
  const { t, tDept } = useLanguage();
  const navigate = useNavigate();

  // Close dropdown when clicking outside or pressing Escape
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  if (!user) return null;

  const handleLogout = () => {
    setOpen(false);
    logout();
    navigate('/login', { replace: true });
  };

  const isGov = role === 'government';
  const dashboardHref = isGov ? '/government/dashboard' : '/citizen/dashboard';
  const roleLabel = isGov
    ? (tDept?.(user.department) || user.organization || t('auth.governmentTab', 'Government Officer'))
    : t('auth.citizenTab', 'Citizen');

  const initial = user.name?.[0]?.toUpperCase() || (isGov ? 'G' : 'C');

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label="User Profile Menu"
        className="flex items-center gap-2 sm:gap-2.5 p-1 sm:px-2.5 sm:py-1.5 rounded-xl hover:bg-gray-100 transition-all focus:outline-none focus:ring-2 focus:ring-green-500/20"
      >
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-sm flex-shrink-0 ${
            isGov ? 'bg-green-800' : 'bg-green-700'
          }`}
        >
          {initial}
        </div>
        <div className="text-left hidden sm:block max-w-[130px] md:max-w-[160px] truncate">
          <p className="text-xs font-semibold text-gray-800 leading-tight truncate">{user.name}</p>
          <p className="text-[11px] text-gray-500 truncate">{roleLabel}</p>
        </div>
        <ChevronDown
          size={14}
          className={`text-gray-400 transition-transform duration-200 hidden sm:block ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-60 sm:w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 animate-fadeIn">
          {/* User Info Header */}
          <div className="px-4 py-2.5 border-b border-gray-100">
            <p className="text-sm font-semibold text-gray-900 truncate">{user.name}</p>
            {(user.email || user.mobile) && (
              <p className="text-xs text-gray-500 truncate mt-0.5">
                {user.email || user.mobile}
              </p>
            )}
            <div className="mt-1.5 flex items-center gap-1.5">
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                  isGov
                    ? 'bg-green-100 text-green-800'
                    : 'bg-emerald-100 text-emerald-800'
                }`}
              >
                {isGov ? 'Official / Officer' : 'Citizen'}
              </span>
              {user.department && (
                <span className="text-[10px] text-gray-400 truncate max-w-[120px]">
                  {tDept?.(user.department) || user.department}
                </span>
              )}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="py-1">
            <Link
              to={dashboardHref}
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 px-4 py-2 text-xs sm:text-sm text-gray-700 hover:bg-green-50 hover:text-green-800 transition-colors"
            >
              <LayoutDashboard size={15} className="text-gray-400 flex-shrink-0" />
              <span>{t('nav.dashboard', 'Dashboard')}</span>
            </Link>
          </div>

          <div className="my-1 border-t border-gray-100" />

          {/* Logout Action */}
          <div className="py-0.5">
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center gap-2.5 px-4 py-2 text-xs sm:text-sm font-medium text-red-600 hover:bg-red-50 transition-colors text-left"
            >
              <LogOut size={15} className="text-red-500 flex-shrink-0" />
              <span>{t('nav.logout', 'Logout')}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
