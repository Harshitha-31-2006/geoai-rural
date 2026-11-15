import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FileText, 
  Clock, 
  CheckCircle2, 
  PlusCircle, 
  BookOpen, 
  ArrowRight,
  AlertCircle
} from 'lucide-react';
import StatCard from '../../components/StatCard';
import ComplaintCard from '../../components/ComplaintCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import dashboardService from '../../services/dashboardService';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

export default function CitizenDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { t, tStatus } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [counts, setCounts] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0
  });
  const [recentComplaints, setRecentComplaints] = useState([]);

  useEffect(() => {
    document.title = "Citizen Dashboard | GeoAI Rural Governance";
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const res = await dashboardService.getCitizen();
      if (res.data?.success) {
        if (res.data?.myCounts) {
          setCounts(res.data.myCounts);
        }
        if (res.data?.recentComplaints) {
          setRecentComplaints(res.data.recentComplaints);
        }
      }
    } catch (err) {
      console.error("Failed to load citizen dashboard:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-green-800 bg-green-100 px-2.5 py-0.5 rounded-full">
            {t('citizenDashboard.tag', 'Citizen Dashboard')}
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">
            {t('citizenDashboard.welcome', 'Welcome back')}, {user?.name || 'Citizen'}
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            {t('citizenDashboard.subtitle', 'Real-time status of village complaints filed by your account.')}
          </p>
        </div>

        <Link
          to="/citizen/submit"
          className="px-4 py-2.5 rounded-xl bg-green-800 hover:bg-green-900 text-white text-xs font-semibold shadow-sm transition-colors flex items-center justify-center gap-2 self-start sm:self-auto"
        >
          <PlusCircle size={15} />
          {t('citizenDashboard.submitNew', 'Submit New Complaint')}
        </Link>
      </div>

      {/* Real-time stats from MongoDB */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title={t('citizenDashboard.totalComplaints', 'Total Complaints')}
          value={counts.total}
          icon={FileText}
          color="blue"
          loading={loading}
          onClick={() => navigate('/citizen/complaints')}
        />
        <StatCard
          title={t('citizenDashboard.pendingReview', 'Pending Review')}
          value={counts.pending}
          icon={Clock}
          color="amber"
          loading={loading}
          onClick={() => navigate('/citizen/complaints?status=Pending')}
        />
        <StatCard
          title={t('citizenDashboard.inProgress', 'In Progress')}
          value={counts.inProgress}
          icon={AlertCircle}
          color="blue"
          loading={loading}
          onClick={() => navigate('/citizen/complaints?status=In Progress')}
        />
        <StatCard
          title={t('citizenDashboard.resolved', 'Resolved')}
          value={counts.resolved}
          icon={CheckCircle2}
          color="green"
          loading={loading}
          onClick={() => navigate('/citizen/complaints?status=Resolved')}
        />
      </div>

      {/* Quick Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div
          onClick={() => navigate('/citizen/submit')}
          className="bg-gradient-to-br from-green-50 to-white rounded-xl p-5 border border-green-100 shadow-sm hover:border-green-300 hover:shadow transition-all cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-lg bg-green-800 text-white flex items-center justify-center mb-3">
            <PlusCircle size={18} />
          </div>
          <h3 className="text-sm font-bold text-gray-900 group-hover:text-green-800">
            {t('citizenDashboard.quickSubmitTitle', 'Submit a Problem')}
          </h3>
          <p className="text-xs text-gray-500 mt-1 leading-relaxed">
            {t('citizenDashboard.quickSubmitDesc', 'Report drinking water leaks, broken village roads, sanitation overflows, or power failures.')}
          </p>
          <div className="mt-3 flex items-center text-xs font-semibold text-green-800 gap-1">
            {t('citizenDashboard.quickSubmitAction', 'File Report')} <ArrowRight size={13} />
          </div>
        </div>

        <div
          onClick={() => navigate('/citizen/complaints')}
          className="bg-gradient-to-br from-blue-50/40 to-white rounded-xl p-5 border border-blue-100 shadow-sm hover:border-blue-300 hover:shadow transition-all cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-lg bg-blue-700 text-white flex items-center justify-center mb-3">
            <FileText size={18} />
          </div>
          <h3 className="text-sm font-bold text-gray-900 group-hover:text-blue-800">
            {t('citizenDashboard.quickTrackTitle', 'Track My Complaints')}
          </h3>
          <p className="text-xs text-gray-500 mt-1 leading-relaxed">
            {t('citizenDashboard.quickTrackDesc', 'Review officer notes, inspection status, replies, and community like interactions.')}
          </p>
          <div className="mt-3 flex items-center text-xs font-semibold text-blue-800 gap-1">
            {t('citizenDashboard.quickTrackAction', 'View History')} <ArrowRight size={13} />
          </div>
        </div>

        <div
          onClick={() => navigate('/citizen/schemes')}
          className="bg-gradient-to-br from-purple-50/40 to-white rounded-xl p-5 border border-purple-100 shadow-sm hover:border-purple-300 hover:shadow transition-all cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-lg bg-purple-700 text-white flex items-center justify-center mb-3">
            <BookOpen size={18} />
          </div>
          <h3 className="text-sm font-bold text-gray-900 group-hover:text-purple-800">
            {t('citizenDashboard.quickSchemesTitle', 'Scheme Eligibility')}
          </h3>
          <p className="text-xs text-gray-500 mt-1 leading-relaxed">
            {t('citizenDashboard.quickSchemesDesc', 'Check your eligibility for flagship Andhra Pradesh welfare and agricultural subsidy programs.')}
          </p>
          <div className="mt-3 flex items-center text-xs font-semibold text-purple-800 gap-1">
            {t('citizenDashboard.quickSchemesAction', 'Assess Eligibility')} <ArrowRight size={13} />
          </div>
        </div>
      </div>

      {/* Recent Submissions Feed */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-bold text-gray-900">{t('citizenDashboard.recentTitle', 'Recent Complaints')}</h2>
            <p className="text-xs text-gray-400">{t('citizenDashboard.recentSubtitle', 'Latest 5 issues submitted under your account.')}</p>
          </div>
          <Link
            to="/citizen/complaints"
            className="text-xs font-semibold text-green-800 hover:text-green-950 flex items-center gap-1"
          >
            {t('common.viewAll', 'View All')} <ArrowRight size={13} />
          </Link>
        </div>

        {loading ? (
          <div className="py-8"><LoadingSpinner /></div>
        ) : recentComplaints.length === 0 ? (
          <div className="text-center py-10 border border-dashed border-gray-200 rounded-xl">
            <div className="text-3xl mb-2">📋</div>
            <p className="text-xs font-semibold text-gray-700">{t('citizenDashboard.noComplaints', 'No complaints filed yet.')}</p>
            <p className="text-[11px] text-gray-400 mt-0.5">{t('citizenDashboard.noComplaintsSub', 'Report your first village or neighborhood grievance.')}</p>
            <Link
              to="/citizen/submit"
              className="inline-flex items-center gap-1.5 mt-3 px-3.5 py-1.5 rounded-lg bg-green-800 text-white text-xs font-semibold hover:bg-green-900"
            >
              <PlusCircle size={13} /> {t('citizenDashboard.submitFirst', 'Submit Issue')}
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {recentComplaints.map((c) => (
              <ComplaintCard
                key={c._id}
                complaint={c}
                onClick={() => navigate(`/citizen/complaints?id=${c._id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
