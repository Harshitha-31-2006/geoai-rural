import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FileText, 
  Clock, 
  CheckCircle2, 
  Sparkles, 
  MapPin, 
  ArrowRight, 
  Building2, 
  Eye, 
  Send 
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import StatCard from '../../components/StatCard';
import ChartCard from '../../components/ChartCard';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';
import AIInsightCard from '../../components/AIInsightCard';
import dashboardService from '../../services/dashboardService';
import complaintService from '../../services/complaintService';
import aiService from '../../services/aiService';
import { useToast } from '../../components/Toast';
import { formatDate, getCategoryIcon } from '../../utils/helpers';
import { useLanguage } from '../../context/LanguageContext';

const GREEN_PALETTE = ['#2d7d2d', '#4caf50', '#6dbb6d', '#81c784', '#a5d6a5', '#c8e6c8', '#1b5e20', '#388e3c'];

export default function GovernmentDashboard() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { t, tCategory, tStatus, tComplaintDesc, tDistrict, tLocation } = useLanguage();

  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, resolved: 0 });
  const [categoryStats, setCategoryStats] = useState([]);
  const [districtStats, setDistrictStats] = useState([]);
  const [recentComplaints, setRecentComplaints] = useState([]);

  // Detail Modal & AI Insight
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [officerStatus, setOfficerStatus] = useState('Pending');
  const [officerNotes, setOfficerNotes] = useState('');
  const [savingStatus, setSavingStatus] = useState(false);

  // AI Insight inside modal
  const [insight, setInsight] = useState(null);
  const [insightLoading, setInsightLoading] = useState(false);

  useEffect(() => {
    document.title = "Government Dashboard | GeoAI Rural Governance";
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const res = await dashboardService.getGovernment();
      if (res.data?.success) {
        setStats(res.data.stats || { total: 0, pending: 0, inProgress: 0, resolved: 0 });
        setCategoryStats(res.data.categoryStats || []);
        setDistrictStats(res.data.districtStats || []);
        setRecentComplaints(res.data.recentComplaints || []);
      }
    } catch (err) {
      console.error("Failed to load government dashboard:", err);
    } finally {
      setLoading(false);
    }
  };

  const openComplaintModal = (c) => {
    setSelectedComplaint(c);
    setOfficerStatus(c.status || 'Pending');
    setOfficerNotes(c.officerNotes || '');
    setInsight(null);
  };

  const handleFetchAIInsight = async () => {
    if (!selectedComplaint) return;
    try {
      setInsightLoading(true);
      const res = await aiService.getComplaintInsight(selectedComplaint._id || selectedComplaint.complaintId);
      if (res.data?.success) {
        setInsight(res.data.insight);
      }
    } catch (err) {
      toast(t('govDashboard.aiInsightError', 'Failed to generate AI insight.'), 'error');
    } finally {
      setInsightLoading(false);
    }
  };

  const handleUpdateStatus = async (e) => {
    e.preventDefault();
    if (!selectedComplaint) return;

    try {
      setSavingStatus(true);
      const res = await complaintService.updateStatus(selectedComplaint._id, {
        status: officerStatus,
        officerNotes: officerNotes.trim()
      });
      if (res.data?.success) {
        toast(`${t('govDashboard.statusUpdatedSuccess', 'Complaint marked as')} ${officerStatus}.`, 'success');
        setSelectedComplaint(res.data.complaint);
        // Refresh dashboard numbers
        fetchDashboardData();
      }
    } catch (err) {
      toast(t('govDashboard.statusUpdateError', 'Failed to update complaint status.'), 'error');
    } finally {
      setSavingStatus(false);
    }
  };

  const localizedCategoryStats = categoryStats.map(item => ({
    ...item,
    displayName: tCategory ? tCategory(item.category) : item.category
  }));

  const localizedDistrictStats = districtStats.map(item => ({
    ...item,
    displayName: tDistrict ? tDistrict(item.district) : item.district
  }));

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      
      {/* Header */}
      <div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-green-800 bg-green-100 px-2.5 py-0.5 rounded-full">
          {t('govDashboard.tag')}
        </span>
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">
          {t('govDashboard.title')}
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
          {t('govDashboard.subtitle')}
        </p>
      </div>

      {/* Main 3 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title={t('govDashboard.totalComplaints')}
          value={stats.total}
          icon={FileText}
          color="blue"
          loading={loading}
          onClick={() => navigate('/government/complaints')}
        />
        <StatCard
          title={t('govDashboard.pendingComplaints')}
          value={stats.pending}
          icon={Clock}
          color="amber"
          loading={loading}
          onClick={() => navigate('/government/complaints?status=Pending')}
        />
        <StatCard
          title={t('govDashboard.resolvedComplaints')}
          value={stats.resolved}
          icon={CheckCircle2}
          color="green"
          loading={loading}
          onClick={() => navigate('/government/complaints?status=Resolved')}
        />
      </div>

      {/* Problem Category & District-wise Statistics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side (7 cols): Category Bar Chart */}
        <div className="lg:col-span-7">
          <ChartCard
            title={t('govDashboard.categoryStatsTitle')}
            subtitle={t('govDashboard.categoryStatsSub')}
            loading={loading}
          >
            {categoryStats.length === 0 ? (
              <div className="h-64 flex flex-col items-center justify-center text-xs text-gray-400">
                <p>{t('govDashboard.noCategoryComplaints')}</p>
                <p className="text-[11px] text-gray-300 mt-1">{t('govDashboard.noCategoryComplaintsSub')}</p>
              </div>
            ) : (
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={localizedCategoryStats} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                    <XAxis 
                      dataKey="displayName" 
                      angle={-25} 
                      textAnchor="end" 
                      tick={{ fontSize: 10, fill: '#4b5563' }} 
                      interval={0}
                    />
                    <YAxis allowDecimals={false} tick={{ fontSize: 10, fill: '#6b7280' }} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '11px' }}
                    />
                    <Bar dataKey="count" fill="#2d7d2d" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </ChartCard>
        </div>

        {/* Right Side (5 cols): District Donut Chart with Map Drilldown */}
        <div className="lg:col-span-5">
          <ChartCard
            title={t('govDashboard.districtStatsTitle')}
            subtitle={t('govDashboard.districtStatsSub')}
            loading={loading}
          >
            {districtStats.length === 0 ? (
              <div className="h-64 flex flex-col items-center justify-center text-xs text-gray-400">
                <p>{t('govDashboard.noDistrictComplaints')}</p>
              </div>
            ) : (
              <div className="h-64 w-full flex flex-col items-center justify-center">
                <ResponsiveContainer width="100%" height={210}>
                  <PieChart>
                    <Pie
                      data={localizedDistrictStats}
                      dataKey="count"
                      nameKey="displayName"
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={75}
                      paddingAngle={2}
                      onClick={(entry) => {
                        if (entry?.district) {
                          navigate(`/government/map?district=${encodeURIComponent(entry.district)}`);
                        }
                      }}
                      className="cursor-pointer"
                    >
                      {localizedDistrictStats.map((entry, index) => (
                        <Cell 
                          key={`cell-${index}`} 
                          fill={GREEN_PALETTE[index % GREEN_PALETTE.length]} 
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(val, name) => [`${val} complaints`, name]}
                      contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', fontSize: '11px' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <p className="text-[11px] text-green-800 font-medium text-center">
                  💡 {t('govDashboard.clickSliceHint')}
                </p>
              </div>
            )}
          </ChartCard>
        </div>

      </div>

      {/* Recent Complaints Section */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-gray-900">{t('govDashboard.recentTitle')}</h2>
            <p className="text-xs text-gray-400">{t('govDashboard.recentSubtitle')}</p>
          </div>
          <button
            onClick={() => navigate('/government/complaints')}
            className="text-xs font-semibold text-green-800 hover:text-green-950 flex items-center gap-1"
          >
            {t('govDashboard.viewAllComplaints')} <ArrowRight size={13} />
          </button>
        </div>

        {loading ? (
          <div className="py-8 text-center text-xs text-gray-400">{t('govDashboard.loadingComplaints', 'Loading complaints...')}</div>
        ) : recentComplaints.length === 0 ? (
          <div className="py-12 text-center text-xs text-gray-400 border border-dashed rounded-xl">
            {t('govDashboard.noComplaintsYet')}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-3 py-2.5 text-left font-semibold text-gray-600">{t('govDashboard.idCol', 'ID')}</th>
                  <th className="px-3 py-2.5 text-left font-semibold text-gray-600">{t('govDashboard.catCol', 'Category')}</th>
                  <th className="px-3 py-2.5 text-left font-semibold text-gray-600">{t('govDashboard.locationCol', 'Location')}</th>
                  <th className="px-3 py-2.5 text-left font-semibold text-gray-600">{t('govDashboard.dateCol', 'Date')}</th>
                  <th className="px-3 py-2.5 text-left font-semibold text-gray-600">{t('govDashboard.statusCol', 'Status')}</th>
                  <th className="px-3 py-2.5 text-right font-semibold text-gray-600">{t('govDashboard.actionCol', 'Action')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentComplaints.map((c) => (
                  <tr key={c._id} className="hover:bg-green-50/40 transition-colors">
                    <td className="px-3 py-2.5 font-mono text-green-700 font-semibold">{c.complaintId}</td>
                    <td className="px-3 py-2.5 font-medium text-gray-800">
                      <span className="flex items-center gap-1">
                        {getCategoryIcon(c.category)} {tCategory(c.category)}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-gray-600">
                      {c.village ? `${tLocation ? tLocation(c.village) : c.village}, ` : ''}{c.mandal ? `${tLocation ? tLocation(c.mandal) : c.mandal}, ` : ''}{tDistrict ? tDistrict(c.district) : c.district}
                    </td>
                    <td className="px-3 py-2.5 text-gray-400">{formatDate(c.date || c.createdAt)}</td>
                    <td className="px-3 py-2.5"><StatusBadge status={c.status} /></td>
                    <td className="px-3 py-2.5 text-right">
                      <button
                        onClick={() => openComplaintModal(c)}
                        className="px-2.5 py-1 rounded bg-green-50 text-green-800 hover:bg-green-100 font-semibold text-[11px] inline-flex items-center gap-1"
                      >
                        <Eye size={12} /> {t('govDashboard.inspectBtn')}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detailed Complaint Modal for Officer with AI Decision Insight */}
      {selectedComplaint && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedComplaint(null)}
          title={`${t('govDashboard.auditModalTitle')} · ${selectedComplaint.complaintId}`}
          size="xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Col (6 cols): Complaint Details + Officer Status Update Form */}
            <div className="lg:col-span-6 space-y-4">
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{getCategoryIcon(selectedComplaint.category)}</span>
                    <span className="font-bold text-sm text-gray-900">{tCategory ? tCategory(selectedComplaint.category) : selectedComplaint.category}</span>
                  </div>
                  <StatusBadge status={selectedComplaint.status} size="md" />
                </div>
                <p className="text-xs text-gray-700 leading-relaxed pt-1">
                  {tComplaintDesc ? tComplaintDesc(selectedComplaint.description) : selectedComplaint.description}
                </p>
                <div className="pt-2 text-[11px] text-gray-500 border-t border-gray-200/60 space-y-0.5">
                  <p><strong>{t('common.district', 'District')}:</strong> {tDistrict ? tDistrict(selectedComplaint.district) : selectedComplaint.district}</p>
                  <p><strong>{t('common.mandal', 'Mandal / City')}:</strong> {tLocation ? tLocation(selectedComplaint.mandal) : (selectedComplaint.mandal || 'N/A')}</p>
                  <p><strong>{t('common.village', 'Village / Area')}:</strong> {tLocation ? tLocation(selectedComplaint.village) : (selectedComplaint.village || 'N/A')}</p>
                  <p><strong>{t('common.filedOn', 'Filed On:')}</strong> {formatDate(selectedComplaint.date || selectedComplaint.createdAt)} {selectedComplaint.time || ''}</p>
                </div>
              </div>

              {/* Status Update Form */}
              <form onSubmit={handleUpdateStatus} className="p-4 rounded-xl border border-green-200 bg-green-50/30 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-green-950 flex items-center gap-1.5">
                  <Building2 size={14} /> {t('govDashboard.statusFormTitle')}
                </h4>

                <div>
                  <label className="block text-[11px] font-semibold text-gray-700 mb-1">{t('govDashboard.statusLabel')}</label>
                  <select
                    value={officerStatus}
                    onChange={(e) => setOfficerStatus(e.target.value)}
                    className="w-full text-xs rounded-lg border border-gray-300 px-3 py-2 bg-white text-gray-800 focus:ring-2 focus:ring-green-500"
                  >
                    <option value="Pending">{tStatus('Pending')}</option>
                    <option value="In Progress">{tStatus('In Progress')}</option>
                    <option value="Resolved">{tStatus('Resolved')}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-gray-700 mb-1">{t('govDashboard.notesLabel')}</label>
                  <textarea
                    rows={3}
                    value={officerNotes}
                    onChange={(e) => setOfficerNotes(e.target.value)}
                    placeholder={t('govDashboard.notesPlaceholder')}
                    className="w-full text-xs rounded-lg border border-gray-300 p-2.5 text-gray-800 focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={savingStatus}
                    className="px-4 py-2 bg-green-800 hover:bg-green-900 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 disabled:opacity-60"
                  >
                    {savingStatus ? t('govDashboard.savingBtn') : t('govDashboard.saveBtn')}
                  </button>
                </div>
              </form>
            </div>

            {/* Right Col (6 cols): Quick AI Decision Support */}
            <div className="lg:col-span-6 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                  <Sparkles size={14} className="text-green-700" /> {t('govDashboard.aiDecisionTitle')}
                </h4>
                {!insight && (
                  <button
                    type="button"
                    onClick={handleFetchAIInsight}
                    disabled={insightLoading}
                    className="px-3 py-1 bg-green-800 hover:bg-green-900 text-white rounded-lg text-xs font-semibold flex items-center gap-1"
                  >
                    <Sparkles size={12} /> {insightLoading ? t('govDashboard.analyzing') : t('govDashboard.generateAIAdvice')}
                  </button>
                )}
              </div>

              {insight ? (
                <AIInsightCard insight={insight} />
              ) : (
                <div className="p-8 border border-dashed border-gray-200 rounded-xl text-center text-xs text-gray-400 bg-gray-50 space-y-2">
                  <Sparkles size={24} className="mx-auto text-gray-300" />
                  <p className="font-semibold text-gray-700">{t('govDashboard.aiAdvicePrompt')}</p>
                  <p className="text-[11px] max-w-xs mx-auto">
                    {t('govDashboard.aiAdvicePromptDesc')}
                  </p>
                </div>
              )}
            </div>

          </div>
        </Modal>
      )}

    </div>
  );
}
