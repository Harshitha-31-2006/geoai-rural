import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, Leaf } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Sidebar({ links, title = 'GeoAI Rural', titleKey }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { t } = useLanguage();

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  const NavLink = ({ item }) => {
    const active = isActive(item.path);
    const Icon = item.icon;
    const label = item.labelKey ? t(item.labelKey, item.label) : item.label;

    return (
      <Link
        to={item.path}
        onClick={() => setMobileOpen(false)}
        className={`sidebar-link flex items-center gap-3 px-4 py-2.5 rounded-r-xl mr-2 text-sm font-medium transition-all ${
          active
            ? 'active text-white bg-white bg-opacity-15 border-l-2 border-green-300'
            : 'text-green-100 hover:text-white hover:bg-white hover:bg-opacity-10'
        }`}
      >
        {Icon && <Icon size={18} className="flex-shrink-0" />}
        <span className="truncate">{label}</span>
      </Link>
    );
  };

  const displayTitle = titleKey ? t(titleKey, title) : title;

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-green-800">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-white bg-opacity-20 rounded-lg flex items-center justify-center flex-shrink-0">
            <Leaf size={14} className="text-white" />
          </div>
          <span className="font-bold text-white text-sm truncate">{displayTitle}</span>
        </div>
        {/* Mobile close */}
        <button
          className="md:hidden text-green-300 hover:text-white"
          onClick={() => setMobileOpen(false)}
          aria-label="Close sidebar"
        >
          <X size={18} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 pt-4 space-y-0.5 overflow-y-auto">
        {links.map((item) => (
          <NavLink key={item.path} item={item} />
        ))}
      </nav>
    </div>
  );

  return (
    <>
      {/* Mobile trigger button — floating hamburger visible only on small screens */}
      <button
        className="md:hidden fixed top-16 left-3 z-30 p-2 bg-green-700 text-white rounded-lg shadow-lg"
        onClick={() => setMobileOpen(true)}
        aria-label="Open sidebar"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-40 flex">
          <div
            className="fixed inset-0 bg-black bg-opacity-40"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-60 bg-green-900 h-full shadow-2xl">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Desktop sidebar — always expanded, no collapse toggle */}
      <aside className="hidden md:flex flex-col bg-green-900 h-full w-56 flex-shrink-0">
        <SidebarContent />
      </aside>
    </>
  );
}
