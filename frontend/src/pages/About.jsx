import React, { useEffect } from 'react';
import { 
  Building2, 
  MapPin, 
  Users, 
  Sparkles, 
  ShieldCheck, 
  HeartHandshake,
  CheckCircle2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function About() {
  const { t } = useLanguage();

  useEffect(() => {
    document.title = "About the Platform | GeoAI Rural Governance Intelligence Platform";
    window.scrollTo(0, 0);
  }, []);

  const stakeholders = [
    { ...t('aboutPage.stakeholders.citizens'), icon: Users },
    { ...t('aboutPage.stakeholders.officers'), icon: Building2 },
    { ...t('aboutPage.stakeholders.teams'), icon: ShieldCheck },
  ];

  const pillars = t('aboutPage.pillars') || [];

  return (
    <div className="bg-white py-12 lg:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section 1: Hero & Purpose */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-green-800 bg-green-100 px-3 py-1 rounded-full">
            {t('aboutPage.tag', 'Institutional Mission')}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-green-950">
            {t('aboutPage.title', 'GeoAI Rural Governance Intelligence Platform')}
          </h1>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            {t('aboutPage.subtitle', 'A state-focused digital governance infrastructure designed specifically for the state of Andhra Pradesh. The platform bridges the gap between rural citizens and district administrations through geocoded problem visualization and intelligent decision support.')}
          </p>
        </div>

        {/* Section 2: Problem Addressed */}
        <div className="bg-green-50/40 rounded-2xl p-8 border border-green-100 space-y-4">
          <h2 className="text-xl font-bold text-green-950">
            {t('aboutPage.problemTitle', 'The Problem We Are Addressing')}
          </h2>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
            {t('aboutPage.problemP1', 'In rural governance, traditional grievance redressal systems suffer from severe spatial disconnect: complaints are logged as text entries without clear geographic localization, leading to delays, duplicated team visits, and lack of accountability across mandals. Citizens are left guessing about the status of their issues, while district administrators lack high-level spatial visibility to deploy departmental resources effectively.')}
          </p>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
            {t('aboutPage.problemP2', 'GeoAI Rural resolves this by coupling automated address geocoding with interactive GIS maps and AI-assisted triage, ensuring that every village road pothole, leaking water pipeline, or broken street transformer is visible, prioritized, and tracked to resolution.')}
          </p>
        </div>

        {/* Section 3: Core Pillars */}
        <div>
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-green-950">
              {t('aboutPage.pillarsTitle', 'Core Technology Pillars')}
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              {t('aboutPage.pillarsSubtitle', 'Engineered with modern, legally compliant, open web and geospatial standards.')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pillars.map((p, i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:border-green-200 transition-all">
                <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-green-700 flex-shrink-0" />
                  {p.title}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {p.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: Who Uses the Platform */}
        <div>
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-green-950">
              {t('aboutPage.stakeholdersTitle', 'Who Uses the Platform?')}
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              {t('aboutPage.stakeholdersSubtitle', 'Role-based access tailored specifically to community members and administrative officers.')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stakeholders.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-green-50 text-green-800 flex items-center justify-center mb-4">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-base font-bold text-gray-900">{s.title}</h3>
                    <p className="text-xs font-semibold text-green-700 mb-3">{s.role}</p>
                    <p className="text-xs text-gray-600 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 5: Andhra Pradesh Commitment */}
        <div className="border-t border-gray-100 pt-10 text-center space-y-4">
          <p className="text-xs uppercase font-bold tracking-widest text-green-800">
            {t('aboutPage.apTag', 'Andhra Pradesh Focused')}
          </p>
          <p className="text-xs text-gray-500 max-w-xl mx-auto leading-relaxed">
            {t('aboutPage.apDistrictsList', 'Covering all 26 reorganized administrative districts: Srikakulam, Vizianagaram, Visakhapatnam, Alluri Sitharama Raju, Anakapalli, Kakinada, Konaseema, East Godavari, Eluru, West Godavari, NTR, Krishna, Guntur, Bapatla, Palnadu, Prakasam, SPS Nellore, Kurnool, Nandyal, Sri Sathya Sai, Anantapur, YSR Kadapa, Chittoor, Tirupati, Annamayya, and Parvathipuram Manyam.')}
          </p>
          <div className="pt-2">
            <Link to="/register" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-green-800 hover:bg-green-900 text-white text-xs font-bold transition-colors">
              {t('aboutPage.joinPlatform', 'Join the Platform Today')}
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
