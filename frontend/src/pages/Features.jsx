import React, { useEffect } from 'react';
import { 
  FileText, 
  MapPin, 
  LayoutDashboard, 
  UserCheck, 
  Sparkles, 
  BookOpen, 
  BarChart, 
  Users, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Features() {
  const { t } = useLanguage();

  useEffect(() => {
    document.title = `${t('featuresPage.title', 'Platform Features & Modules')} | GeoAI Rural`;
    window.scrollTo(0, 0);
  }, []);

  const featureSections = [
    {
      id: "complaints",
      icon: FileText,
      tag: t('featuresPage.modules.complaints.tag', 'Citizen Grievances'),
      title: t('featuresPage.modules.complaints.title', 'Smart Complaint System'),
      description: t('featuresPage.modules.complaints.desc', 'A frictionless, transparent complaint submission portal designed specifically for rural and urban citizens of Andhra Pradesh.'),
      bullets: t('featuresPage.modules.complaints.bullets') || [
        'Category selection across Water, Roads, Sanitation, Power, Healthcare, Education, and Civic issues.',
        'Automatic background geocoding via OpenStreetMap Nominatim — no manual latitude or longitude required from citizens.',
        'District → Mandal/City → Village/Area cascade dropdowns covering all 26 reorganised AP districts.',
        'Automated unique Complaint ID generation (CMP-XXXXX) for transparent tracking.',
        'Real-time status updates (Pending, In Progress, Resolved) with government officer notes.'
      ]
    },
    {
      id: "map",
      icon: MapPin,
      tag: t('featuresPage.modules.map.tag', 'Geospatial Intelligence'),
      title: t('featuresPage.modules.map.title', 'GIS Village Map'),
      description: t('featuresPage.modules.map.desc', 'Visualizing civic issues spatially to empower administrators with district, mandal, and village level situational awareness.'),
      bullets: t('featuresPage.modules.map.bullets') || [
        'Interactive React Leaflet canvas centered on Andhra Pradesh with OpenStreetMap tiles.',
        'Real geocoded GPS pin markers color-coded by lifecycle status (Pending: Amber, In Progress: Blue, Resolved: Green).',
        'Exact Location zoom capability displaying landmarks and street contours.',
        'One-click turn-by-turn routing via Google Maps integration for field inspection squads.',
        'Instant district drilldown: clicking any AP district filters and fits bounds immediately.'
      ]
    },
    {
      id: "ai",
      icon: Sparkles,
      tag: t('featuresPage.modules.ai.tag', 'Artificial Intelligence'),
      title: t('featuresPage.modules.ai.title', 'AI Decision Support System'),
      description: t('featuresPage.modules.ai.desc', 'Intelligent root-cause diagnostics and suggested response workflows for government officials.'),
      bullets: t('featuresPage.modules.ai.bullets') || [
        'Abstracted backend AI service layer compatible with Google Gemini API and structured heuristic fallback.',
        'Root cause suggestions (e.g. pipeline bursts, transformer failure, desilting needs).',
        'Structured action plans outlining field verification procedures, priority classification, and turnaround estimates.',
        'Automatic department attribution (Water Resources, APSPDCL, R&B, Health, Panchayat Raj).',
        'Clear demarcation: AI outputs are transparently tagged as advisory assistance for officers.'
      ]
    },
    {
      id: "citizen-dashboard",
      icon: UserCheck,
      tag: t('featuresPage.modules.citizenDashboard.tag', 'Citizen Portal'),
      title: t('featuresPage.modules.citizenDashboard.title', 'Citizen Dashboard'),
      description: t('featuresPage.modules.citizenDashboard.desc', 'Dedicated dashboard for citizens to file issues, track their progress, and explore government welfare schemes.'),
      bullets: t('featuresPage.modules.citizenDashboard.bullets') || [
        'Live count of citizen\'s total, pending, and resolved complaints fetched directly from MongoDB.',
        'Full complaint history timeline with officer action notes and timestamped resolution events.',
        'Interactive engagement allowing citizens to track progress or submit follow-up details.',
        'Protected JWT authenticated citizen sessions.'
      ]
    },
    {
      id: "gov-dashboard",
      icon: LayoutDashboard,
      tag: t('featuresPage.modules.govDashboard.tag', 'Administration'),
      title: t('featuresPage.modules.govDashboard.title', 'Government Officer Dashboard'),
      description: t('featuresPage.modules.govDashboard.desc', 'Executive control center providing district collectors, department heads, and field supervisors high-level clarity.'),
      bullets: t('featuresPage.modules.govDashboard.bullets') || [
        'Real-time counts for Total, Pending, and Resolved grievances across Andhra Pradesh.',
        'Category distribution bar charts highlighting problem hot-spots.',
        'District-wise pie & donut distribution charts with interactive navigation directly to the GIS map.',
        'Recent complaints audit feed with instant "Quick AI Insight" generator button.'
      ]
    },
    {
      id: "schemes",
      icon: BookOpen,
      tag: t('featuresPage.modules.schemes.tag', 'Welfare Monitoring'),
      title: t('featuresPage.modules.schemes.title', 'Government Scheme Monitoring'),
      description: t('featuresPage.modules.schemes.desc', 'Connecting rural citizens to active welfare schemes in Andhra Pradesh with an intelligent eligibility engine.'),
      bullets: t('featuresPage.modules.schemes.bullets') || [
        'Repository of flagship AP schemes: YSR Rythu Bharosa, PMAY-G, Aarogyasri, Ammavodi, MGNREGS, and more.',
        'Citizen eligibility assessment form testing age, gender, occupation, income, and district criteria.',
        'Instant categorization into Eligible, Possibly Eligible, and Not Eligible with document checklists.',
        'Strict data privacy: Aadhaar numbers are masked in the UI and never permanently recorded.'
      ]
    },
    {
      id: "teams",
      icon: Users,
      tag: t('featuresPage.modules.teams.tag', 'Field Operations'),
      title: t('featuresPage.modules.teams.title', 'Government Team Monitoring'),
      description: t('featuresPage.modules.teams.desc', 'Managing and tracking departmental response teams across districts for swift accountability.'),
      bullets: t('featuresPage.modules.teams.bullets') || [
        'Directory of active teams across Water Resources, Roads & Buildings, Health, Education, and Sanitation.',
        'Assigned responsible officers, direct contact conduits, and designated district jurisdictions.',
        'Real-time tally of assigned vs. successfully resolved field tickets.',
        'Direct synchronization with Home page "Government Teams" live platform metric.'
      ]
    },
    {
      id: "analytics",
      icon: BarChart,
      tag: t('featuresPage.modules.analytics.tag', 'Reporting & BI'),
      title: t('featuresPage.modules.analytics.title', 'Analytics & Executive Reports'),
      description: t('featuresPage.modules.analytics.desc', 'Data-driven governance insights powered strictly by verified database records without simulated numbers.'),
      bullets: t('featuresPage.modules.analytics.bullets') || [
        'Monthly trend analysis evaluating seasonal surges in water or road repairs.',
        'Category breakdown metrics for district budgeting and team allocation.',
        'Flexible filtering by District, Status, and Category.',
        'Print-ready structured reports for administrative reviews.'
      ]
    }
  ];

  return (
    <div className="bg-white py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-green-800 bg-green-100 px-3 py-1 rounded-full">
            {t('featuresPage.tag', 'Comprehensive Architecture')}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-green-950 mt-3">
            {t('featuresPage.title', 'Platform Features & Modules')}
          </h1>
          <p className="text-sm sm:text-base text-gray-600 mt-3 leading-relaxed">
            {t('featuresPage.subtitle', 'Engineered exclusively for Andhra Pradesh rural administration, merging GIS mapping, artificial intelligence, citizen transparency, and field team governance.')}
          </p>
        </div>

        {/* Feature Grid */}
        <div className="space-y-12">
          {featureSections.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                id={item.id}
                className="scroll-mt-24 bg-white rounded-2xl border border-gray-100 shadow-sm hover:border-green-200 transition-all p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Column */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="inline-flex items-center gap-2">
                      <div className="w-10 h-10 rounded-xl bg-green-100/70 text-green-800 flex items-center justify-center">
                        <Icon size={20} />
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-green-800">
                        {item.tag}
                      </span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                      {item.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="pt-2">
                      <Link
                        to="/register"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-800 hover:text-green-950"
                      >
                        {t('featuresPage.accessModule', 'Access this module')} <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>

                  {/* Right Column: Key Capabilities */}
                  <div className="lg:col-span-7 bg-green-50/40 rounded-xl p-5 sm:p-6 border border-green-100/70">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-green-900 mb-3">
                      {t('featuresPage.capabilities', 'Operational Capabilities')}
                    </h3>
                    <ul className="space-y-2.5">
                      {item.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5 text-xs text-gray-700 leading-relaxed">
                          <CheckCircle2 size={15} className="text-green-700 flex-shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Footer CTA */}
        <div className="mt-16 bg-green-900 rounded-2xl p-8 text-center text-white space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold">
            {t('featuresPage.experienceTitle', 'Experience the Platform in Action')}
          </h2>
          <p className="text-xs sm:text-sm text-green-200 max-w-xl mx-auto">
            {t('featuresPage.experienceSubtitle', 'Citizens can register to report community concerns, while public officials can review live complaints and explore GIS mapping.')}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link to="/register" className="px-5 py-2.5 rounded-lg bg-white text-green-900 text-xs font-bold hover:bg-green-50">
              {t('featuresPage.registerNow', 'Register Now')}
            </Link>
            <Link to="/login" className="px-5 py-2.5 rounded-lg border border-green-400 text-white text-xs font-semibold hover:bg-green-800">
              {t('featuresPage.signIn', 'Sign In')}
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
