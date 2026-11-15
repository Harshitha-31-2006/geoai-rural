import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Building2, 
  FileText, 
  Clock, 
  CheckCircle2, 
  Users, 
  Map, 
  Sparkles, 
  BarChart3, 
  ShieldCheck, 
  ChevronRight,
  ArrowRight,
  Landmark,
  Compass
} from 'lucide-react';
import StatCard from '../components/StatCard';
import Modal from '../components/Modal';
import dashboardService from '../services/dashboardService';
import complaintService from '../services/complaintService';
import teamService from '../services/teamService';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import ComplaintTable from '../components/ComplaintTable';
import GovernmentTeamCard from '../components/GovernmentTeamCard';

export default function Home() {
  const { t } = useLanguage();
  const { isAuthenticated, role } = useAuth();
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    villagesCovered: 0,
    totalComplaints: 0,
    pendingComplaints: 0,
    resolvedComplaints: 0,
    governmentTeams: 0
  });
  const [loading, setLoading] = useState(true);

  // Modal drilldown states
  const [activeModal, setActiveModal] = useState(null); // 'villages' | 'total' | 'pending' | 'resolved' | 'teams'
  const [modalLoading, setModalLoading] = useState(false);
  const [modalData, setModalData] = useState([]);
  const [modalTitle, setModalTitle] = useState('');

  useEffect(() => {
    document.title = `${t('hero.title', 'GeoAI Rural Governance Intelligence Platform')} | Andhra Pradesh`;
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await dashboardService.getPlatformStats();
      if (res.data?.success && res.data?.stats) {
        setStats(res.data.stats);
      }
    } catch (err) {
      console.error("Failed to load platform stats:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatClick = async (type) => {
    setActiveModal(type);
    setModalLoading(true);
    setModalData([]);

    try {
      if (type === 'villages') {
        setModalTitle(t('impact.villagesModalTitle', 'Villages Covered Across Andhra Pradesh'));
        const res = await complaintService.getAll({ limit: 100 });
        if (res.data?.complaints) {
          const uniqueVillages = [];
          const seen = new Set();
          res.data.complaints.forEach(c => {
            const key = `${c.village || 'General Area'}-${c.mandal}-${c.district}`;
            if (!seen.has(key)) {
              seen.add(key);
              uniqueVillages.push({
                village: c.village || 'N/A',
                mandal: c.mandal || 'N/A',
                district: c.district,
                complaintsCount: 1
              });
            }
          });
          setModalData(uniqueVillages);
        }
      } else if (type === 'total') {
        setModalTitle(t('impact.totalModalTitle', 'All Registered Citizen Complaints'));
        const res = await complaintService.getAll({ limit: 50 });
        if (res.data?.complaints) setModalData(res.data.complaints);
      } else if (type === 'pending') {
        setModalTitle(t('impact.pendingModalTitle', 'Pending Citizen Complaints'));
        const res = await complaintService.getAll({ status: 'Pending', limit: 50 });
        if (res.data?.complaints) setModalData(res.data.complaints);
      } else if (type === 'resolved') {
        setModalTitle(t('impact.resolvedModalTitle', 'Resolved Complaints History'));
        const res = await complaintService.getAll({ status: 'Resolved', limit: 50 });
        if (res.data?.complaints) setModalData(res.data.complaints);
      } else if (type === 'teams') {
        setModalTitle(t('impact.teamsModalTitle', 'Active Government Response Teams'));
        const res = await teamService.getAll();
        if (res.data?.teams) setModalData(res.data.teams);
      }
    } catch (err) {
      console.error("Failed to fetch drilldown data:", err);
    } finally {
      setModalLoading(false);
    }
  };

  const coreFeatures = [
    {
      id: 'complaint',
      title: t('coreFeatures.complaints.title', 'Smart Complaint System'),
      description: t('coreFeatures.complaints.desc', 'Streamlined grievance filing with automated geocoding, district-to-village localization, and zero manual coordinate hassles.'),
      icon: FileText,
      link: '/features#complaints',
      badge: t('coreFeatures.complaints.badge', 'Citizen-Centric')
    },
    {
      id: 'gis',
      title: t('coreFeatures.map.title', 'Village Map'),
      description: t('coreFeatures.map.desc', 'High-precision interactive GIS map covering all 26 districts of Andhra Pradesh with live complaint markers and turn-by-turn routing.'),
      icon: Map,
      link: '/features#map',
      badge: t('coreFeatures.map.badge', 'GIS Enabled')
    },
    {
      id: 'ai',
      title: t('coreFeatures.ai.title', 'AI-Based Solutions'),
      description: t('coreFeatures.ai.desc', 'Automated problem summarization, possible root-cause detection, and structured action proposals to empower local field officers.'),
      icon: Sparkles,
      link: '/features#ai',
      badge: t('coreFeatures.ai.badge', 'Decision Support')
    },
    {
      id: 'teams',
      title: t('coreFeatures.teams.title', 'Government Team Monitoring'),
      description: t('coreFeatures.teams.desc', 'Real-time oversight of departmental response squads, district field teams, and designated responsible officers across mandals.'),
      icon: Users,
      link: '/features#teams',
      badge: t('coreFeatures.teams.badge', 'Field Oversight')
    },
    {
      id: 'dss',
      title: t('coreFeatures.dss.title', 'Decision Support System'),
      description: t('coreFeatures.dss.desc', 'Systematic intelligence for public officials to prioritize emergency infrastructure repairs, health interventions, and water restoration.'),
      icon: ShieldCheck,
      link: '/features#decision',
      badge: t('coreFeatures.dss.badge', 'Governance')
    },
    {
      id: 'analytics',
      title: t('coreFeatures.analytics.title', 'Analytics & Reports'),
      description: t('coreFeatures.analytics.desc', 'Comprehensive district-wise, category-wise, and monthly trend reporting powered strictly by verified database metrics.'),
      icon: BarChart3,
      link: '/features#analytics',
      badge: t('coreFeatures.analytics.badge', 'Real-time BI')
    }
  ];

  return (
    <div className="bg-white">
      {/* ===================== HERO SECTION ===================== */}
      <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-gray-100 bg-gradient-to-b from-green-50/50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-100/80 border border-green-200 text-green-900 text-xs font-semibold tracking-wide">
                <span className="w-2 h-2 rounded-full bg-green-600 animate-pulse"></span>
                {t('hero.tag', 'Andhra Pradesh Rural Governance Initiative')}
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-green-950 tracking-tight leading-[1.18]">
                {t('hero.title', 'GeoAI Rural Governance Intelligence Platform')}
              </h1>

              <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl font-normal">
                {t('hero.subtitle', 'AI-powered decision support system for rural development and smart governance across all 26 districts of Andhra Pradesh. Combining GIS mapping, transparent citizen grievance handling, and actionable governance intelligence.')}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to={isAuthenticated ? (role === 'government' ? '/government/dashboard' : '/citizen/dashboard') : '/register'}
                  className="px-6 py-3.5 rounded-xl bg-green-800 hover:bg-green-900 text-white font-medium text-sm shadow-sm hover:shadow transition-all inline-flex items-center gap-2"
                >
                  {t('hero.getStarted', 'Get Started')} <ArrowRight size={16} />
                </Link>

                <Link
                  to="/about"
                  className="px-6 py-3.5 rounded-xl border border-green-800/30 hover:border-green-800 text-green-900 font-medium text-sm hover:bg-green-50/60 transition-all inline-flex items-center gap-2"
                >
                  {t('hero.learnMore', 'Learn More')}
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 border-t border-gray-200/60 grid grid-cols-3 gap-4 max-w-lg">
                <div>
                  <p className="text-xs font-bold text-green-900">{t('hero.districts26', '26 Districts')}</p>
                  <p className="text-[11px] text-gray-500">{t('hero.fullAPCoverage', 'Full AP Coverage')}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-green-900">{t('hero.gisAI', 'GIS + AI')}</p>
                  <p className="text-[11px] text-gray-500">{t('hero.autoGeocoding', 'Automated Geocoding')}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-green-900">{t('hero.realtimeSync', '100% Real-Time')}</p>
                  <p className="text-[11px] text-gray-500">{t('hero.liveDBSync', 'Live Database Sync')}</p>
                </div>
              </div>
            </div>

            {/* Right Column: Andhra Pradesh Hero Illustration */}
            <div className="lg:col-span-5 flex justify-center items-center">
              <div className="relative w-full max-w-lg bg-white rounded-2xl p-2 border border-gray-100 shadow-sm flex items-center justify-center">
                <img
                  src="/assets/andhra-pradesh-rural-map.png"
                  alt="Andhra Pradesh Rural Governance Map"
                  className="w-full h-full object-contain select-none"
                  style={{ objectFit: 'contain', width: '100%', height: '100%' }}
                  loading="eager"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ===================== PLATFORM IMPACT SECTION ===================== */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-green-950">
              {t('impact.title', 'Platform Impact')}
            </h2>
            <p className="text-sm text-green-700 font-medium mt-1">
              {t('impact.subtitle', 'Updated in Real Time directly from MongoDB')}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {t('impact.note', 'Click any metric card below to review detailed records.')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <StatCard
              title={t('impact.villagesCovered', 'Villages Covered')}
              value={stats.villagesCovered}
              icon={Landmark}
              color="green"
              loading={loading}
              onClick={() => handleStatClick('villages')}
            />
            <StatCard
              title={t('impact.totalComplaints', 'Total Complaints')}
              value={stats.totalComplaints}
              icon={FileText}
              color="blue"
              loading={loading}
              onClick={() => handleStatClick('total')}
            />
            <StatCard
              title={t('impact.pendingComplaints', 'Pending Complaints')}
              value={stats.pendingComplaints}
              icon={Clock}
              color="amber"
              loading={loading}
              onClick={() => handleStatClick('pending')}
            />
            <StatCard
              title={t('impact.resolvedComplaints', 'Resolved Complaints')}
              value={stats.resolvedComplaints}
              icon={CheckCircle2}
              color="green"
              loading={loading}
              onClick={() => handleStatClick('resolved')}
            />
            <StatCard
              title={t('impact.governmentTeams', 'Government Teams')}
              value={stats.governmentTeams}
              icon={Users}
              color="purple"
              loading={loading}
              onClick={() => handleStatClick('teams')}
            />
          </div>
        </div>
      </section>

      {/* ===================== EVERYTHING A RURAL TEAM NEEDS ===================== */}
      <section className="py-16 sm:py-20 bg-green-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-block px-3 py-1 rounded-full bg-green-100 text-green-800 text-xs font-semibold mb-2">
              {t('coreFeatures.badge', 'Capabilities')}
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-green-950">
              {t('coreFeatures.title', 'Everything a Rural Governance Team Needs')}
            </h2>
            <p className="text-sm text-gray-600 mt-2">
              {t('coreFeatures.subtitle', 'Integrated toolset enabling field officers and district administrators to respond efficiently to rural public infrastructure and civic grievances.')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreFeatures.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.id}
                  onClick={() => navigate(feat.link)}
                  className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:border-green-200 transition-all cursor-pointer group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl bg-green-50 border border-green-100 flex items-center justify-center text-green-800 group-hover:bg-green-800 group-hover:text-white transition-colors">
                        <Icon size={20} />
                      </div>
                      <span className="text-[11px] font-semibold tracking-wide text-green-800 px-2.5 py-0.5 rounded-full bg-green-50">
                        {feat.badge}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-gray-900 group-hover:text-green-800 transition-colors">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed mt-2">
                      {feat.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-50 flex items-center text-xs font-semibold text-green-800 group-hover:text-green-900 gap-1">
                    {t('coreFeatures.exploreDetails', 'Explore Details')} <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================== HOW IT WORKS PREVIEW ===================== */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-green-950">
              {t('howItWorks.previewTitle', 'Transparent Governance in Action')}
            </h2>
            <p className="text-sm text-gray-600 mt-2">
              {t('howItWorks.previewSubtitle', 'From village reporting to officer resolution with complete accountability at every milestone.')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="bg-green-50/40 rounded-xl p-6 border border-green-100">
              <div className="w-8 h-8 rounded-full bg-green-800 text-white font-bold flex items-center justify-center text-xs mb-4">
                1
              </div>
              <h4 className="font-bold text-sm text-gray-900">
                {t('howItWorks.step1PTitle', 'Citizen Reports Problem')}
              </h4>
              <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                {t('howItWorks.step1PDesc', 'A citizen submits a water, road, electricity or civic issue. The location is automatically geocoded without requiring GPS coordinates.')}
              </p>
            </div>

            <div className="bg-green-50/40 rounded-xl p-6 border border-green-100">
              <div className="w-8 h-8 rounded-full bg-green-800 text-white font-bold flex items-center justify-center text-xs mb-4">
                2
              </div>
              <h4 className="font-bold text-sm text-gray-900">
                {t('howItWorks.step2PTitle', 'AI Analyzes & Pinpoints on GIS')}
              </h4>
              <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                {t('howItWorks.step2PDesc', 'The issue is automatically mapped to the AP Village GIS grid. The AI decision engine proposes causes, inspection steps, and departmental contacts.')}
              </p>
            </div>

            <div className="bg-green-50/40 rounded-xl p-6 border border-green-100">
              <div className="w-8 h-8 rounded-full bg-green-800 text-white font-bold flex items-center justify-center text-xs mb-4">
                3
              </div>
              <h4 className="font-bold text-sm text-gray-900">
                {t('howItWorks.step3PTitle', 'Officer Acts & Resolves')}
              </h4>
              <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                {t('howItWorks.step3PDesc', 'Departmental field teams inspect the site, update status to In Progress, complete restoration, and mark it Resolved with public transparency.')}
              </p>
            </div>
          </div>

          <div className="text-center mt-10">
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-2 text-sm font-semibold text-green-800 hover:text-green-950 underline underline-offset-4"
            >
              {t('howItWorks.fullWorkflowLink', 'See the complete 10-step institutional workflow →')}
            </Link>
          </div>
        </div>
      </section>

      {/* ===================== CALL TO ACTION ===================== */}
      <section className="py-16 bg-gradient-to-r from-green-900 to-green-950 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {t('cta.title', 'Ready to Participate in Smart Rural Governance?')}
          </h2>
          <p className="text-green-100 text-sm max-w-xl mx-auto leading-relaxed">
            {t('cta.desc', 'Whether you are a citizen reporting an infrastructure breakdown or an Andhra Pradesh government officer coordinating field teams, GeoAI platform provides real-time transparency.')}
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              to="/register"
              className="px-6 py-3 rounded-xl bg-white text-green-950 font-bold text-sm hover:bg-green-50 transition-colors"
            >
              {t('cta.registerCitizen', 'Register as Citizen')}
            </Link>
            <Link
              to="/login"
              className="px-6 py-3 rounded-xl border border-green-400 text-white font-semibold text-sm hover:bg-green-800 transition-colors"
            >
              {t('cta.officerSignIn', 'Government Officer Sign In')}
            </Link>
          </div>
        </div>
      </section>

      {/* ===================== STAT DRILLDOWN MODAL ===================== */}
      <Modal
        isOpen={!!activeModal}
        onClose={() => setActiveModal(null)}
        title={modalTitle}
        size="lg"
      >
        {modalLoading ? (
          <div className="py-12 text-center text-sm text-gray-500">
            {t('impact.fetchingRecords', 'Fetching latest database records...')}
          </div>
        ) : (
          <div>
            {activeModal === 'villages' && (
              <div className="space-y-3">
                <p className="text-xs text-gray-500 mb-2">
                  {t('impact.villagesModalTitle', 'Villages Covered Across Andhra Pradesh')}:
                </p>
                {modalData.length === 0 ? (
                  <p className="text-xs text-gray-400 py-6 text-center">
                    {t('impact.noVillages', 'No villages recorded in MongoDB yet.')}
                  </p>
                ) : (
                  <div className="divide-y divide-gray-100 max-h-96 overflow-y-auto">
                    {modalData.map((v, i) => (
                      <div key={i} className="py-2.5 flex items-center justify-between text-xs">
                        <div>
                          <span className="font-semibold text-gray-800">{v.village}</span>
                          <span className="text-gray-500 ml-1">({v.mandal}, {v.district})</span>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-green-50 text-green-700 font-medium text-[11px]">
                          {t('common.andhraPradesh', 'Andhra Pradesh')}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {(activeModal === 'total' || activeModal === 'pending' || activeModal === 'resolved') && (
              <div>
                <ComplaintTable
                  complaints={modalData}
                  onRowClick={(c) => {
                    setActiveModal(null);
                    if (role === 'government') {
                      navigate('/government/complaints');
                    } else if (role === 'citizen') {
                      navigate('/citizen/complaints');
                    } else {
                      navigate('/login');
                    }
                  }}
                  emptyMessage={t('common.noData', 'No complaints found for this status in MongoDB.')}
                />
              </div>
            )}

            {activeModal === 'teams' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-96 overflow-y-auto">
                {modalData.length === 0 ? (
                  <div className="col-span-2 py-8 text-center text-xs text-gray-400">
                    {t('impact.noTeams', 'No active government teams found. Run seed script or create teams.')}
                  </div>
                ) : (
                  modalData.map((t) => (
                    <GovernmentTeamCard key={t._id} team={t} />
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
