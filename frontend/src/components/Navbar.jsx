import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Leaf, Menu, X, ChevronDown, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import LanguageSelector from './LanguageSelector';

const navLinks = [
  { key: 'nav.home', href: '/' },
  { key: 'nav.features', href: '/features' },
  { key: 'nav.howItWorks', href: '/how-it-works' },
  { key: 'nav.about', href: '/about' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { isAuthenticated, user, role, logout } = useAuth();
  const { t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  const handleLogout = () => { logout(); navigate('/'); };
  const dashboardHref = role === 'government' ? '/government/dashboard' : '/citizen/dashboard';

  const isActive = (href) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href);
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-40 bg-white transition-shadow ${scrolled ? 'shadow-md' : 'shadow-sm'} border-b border-gray-100`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 flex-shrink-0">
              <div className="w-7 h-7 bg-green-700 rounded-lg flex items-center justify-center">
                <Leaf size={15} className="text-white" />
              </div>
              <span className="font-bold text-green-900 text-sm">
                {t('nav.brand', 'GeoAI Rural')}
              </span>
            </Link>

            {/* Center nav links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(({ key, href }) => (
                <Link
                  key={href}
                  to={href}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive(href) ? 'text-green-700 bg-green-50' : 'text-gray-600 hover:text-green-700 hover:bg-green-50'
                  }`}
                >
                  {t(key)}
                </Link>
              ))}
              {isAuthenticated && (
                <Link
                  to={dashboardHref}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname.startsWith('/citizen') || location.pathname.startsWith('/government')
                      ? 'text-green-700 bg-green-50' : 'text-gray-600 hover:text-green-700 hover:bg-green-50'
                  }`}
                >
                  {t('nav.dashboard')}
                </Link>
              )}
              {isAuthenticated && role === 'government' && (
                <Link
                  to="/government/ai-insights"
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === '/government/ai-insights' ? 'text-green-700 bg-green-50' : 'text-gray-600 hover:text-green-700 hover:bg-green-50'
                  }`}
                >
                  {t('nav.aiInsights')}
                </Link>
              )}
            </div>

            {/* Right side */}
            <div className="hidden md:flex items-center gap-2">
              <LanguageSelector />
              {!isAuthenticated ? (
                <>
                  <Link to="/register" className="px-3 py-1.5 text-sm font-medium text-green-700 border border-green-700 rounded-lg hover:bg-green-50 transition-colors">
                    {t('nav.register')}
                  </Link>
                  <Link to="/login" className="px-3 py-1.5 text-sm font-medium text-white bg-green-700 rounded-lg hover:bg-green-800 transition-colors">
                    {t('nav.login')}
                  </Link>
                </>
              ) : (
                <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen((o) => !o)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-green-50 transition-colors"
                  >
                    <div className="w-7 h-7 bg-green-700 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      {user?.name?.[0]?.toUpperCase() || 'U'}
                    </div>
                    <span className="text-sm font-medium text-gray-700 max-w-24 truncate">{user?.name}</span>
                    <ChevronDown size={13} className={`text-gray-400 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {userMenuOpen && (
                    <div className="absolute right-0 top-full mt-1 bg-white border border-gray-100 rounded-xl shadow-lg py-1 w-44 z-50">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="text-xs font-medium text-gray-800 truncate">{user?.name}</p>
                        <p className="text-xs text-gray-400 capitalize">{role}</p>
                      </div>
                      <Link to={dashboardHref} onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-green-50">
                        <User size={14} /> {t('nav.dashboard', 'Dashboard')}
                      </Link>
                      <button onClick={() => { setUserMenuOpen(false); handleLogout(); }} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                        <LogOut size={14} /> {t('nav.logout')}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Mobile burger */}
            <button className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100" onClick={() => setMobileOpen((o) => !o)}>
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 py-3 space-y-1 fade-in">
            {navLinks.map(({ key, href }) => (
              <Link key={href} to={href} className="block px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-green-50">
                {t(key)}
              </Link>
            ))}
            {isAuthenticated && (
              <Link to={dashboardHref} className="block px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-green-50">
                {t('nav.dashboard')}
              </Link>
            )}
            <div className="pt-2 border-t border-gray-100 flex items-center gap-2 flex-wrap">
              <LanguageSelector />
              {!isAuthenticated ? (
                <>
                  <Link to="/register" className="px-3 py-1.5 text-sm text-green-700 border border-green-700 rounded-lg">{t('nav.register')}</Link>
                  <Link to="/login" className="px-3 py-1.5 text-sm text-white bg-green-700 rounded-lg">{t('nav.login')}</Link>
                </>
              ) : (
                <button onClick={handleLogout} className="flex items-center gap-1.5 text-sm text-red-600 px-3 py-1.5 hover:bg-red-50 rounded-lg">
                  <LogOut size={14} /> {t('nav.logout')}
                </button>
              )}
            </div>
          </div>
        )}
      </nav>
      <div className="h-14" />
    </>
  );
}
