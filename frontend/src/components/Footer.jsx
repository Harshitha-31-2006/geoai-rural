import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  const links = [
    { label: t('nav.home', 'Home'), to: '/' },
    { label: t('nav.features', 'Features'), to: '/features' },
    { label: t('nav.howItWorks', 'How It Works'), to: '/how-it-works' },
    { label: t('nav.about', 'About'), to: '/about' },
  ];

  return (
    <footer className="bg-green-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                <Leaf size={17} className="text-white" />
              </div>
              <span className="font-bold text-base">{t('nav.brand', 'GeoAI Rural')}</span>
            </div>
            <p className="text-green-200 text-sm leading-relaxed mb-4">
              {t('footer.desc', 'GeoAI Rural Governance Intelligence Platform — combining GIS, AI, and citizen participation for transparent, accountable rural governance in Andhra Pradesh.')}
            </p>
            <div className="flex items-center gap-2 text-green-300 text-xs">
              <MapPin size={12} />
              <span>{t('footer.location', 'Andhra Pradesh, India')}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-sm mb-4 text-green-100">{t('footer.quickLinks', 'Quick Links')}</h4>
            <ul className="space-y-2">
              {links.map(({ label, to }) => (
                <li key={to}>
                  <Link to={to} className="text-green-300 text-sm hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div>
            <h4 className="font-semibold text-sm mb-4 text-green-100">{t('footer.getInvolved', 'Get Involved')}</h4>
            <div className="space-y-2 mb-6">
              <Link to="/register" className="block w-full text-center py-2 px-4 bg-white text-green-900 rounded-lg text-sm font-semibold hover:bg-green-50 transition-colors">
                {t('footer.registerCitizen', 'Register as Citizen')}
              </Link>
              <Link to="/login" className="block w-full text-center py-2 px-4 border border-green-400 text-green-100 rounded-lg text-sm hover:bg-green-800 transition-colors">
                {t('footer.govLogin', 'Government Login')}
              </Link>
            </div>
            <p className="text-green-400 text-xs">
              {t('footer.disclaimer', 'AI suggestions are advisory only and do not constitute official government decisions.')}
            </p>
          </div>
        </div>

        <div className="border-t border-green-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-green-400 text-xs">
            {t('footer.copyright', '© 2024 GeoAI Rural Governance Intelligence Platform · Government of Andhra Pradesh')}
          </p>
          <p className="text-green-500 text-xs">
            {t('footer.builtWith', 'Built with GIS · AI · Citizen Technology')}
          </p>
        </div>
      </div>
    </footer>
  );
}
