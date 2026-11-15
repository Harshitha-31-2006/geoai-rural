import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  MapPin, 
  Eye, 
  Building2, 
  Sparkles, 
  Calendar, 
  Download,
  RotateCcw
} from 'lucide-react';
import complaintService from '../../services/complaintService';
import aiService from '../../services/aiService';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';
import AIInsightCard from '../../components/AIInsightCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import { apDistricts } from '../../data/apDistricts';
import { useToast } from '../../components/Toast';
import { formatDate, getCategoryIcon } from '../../utils/helpers';
import { useLanguage } from '../../context/LanguageContext';

const CATEGORIES = ['Water Supply', 'Road Problems', 'Sanitation & Drainage', 'Electricity', 'Healthcare', 'Education', 'Public Issues', 'Other'];

export default function ViewComplaints() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialStatus = searchParams.get('status') || 'All';

  const { toast } = useToast();
  const { t, tCategory, tStatus, tComplaintDesc, tDistrict, tLocation } = useLanguage();

  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);

  // Filters
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState(initialStatus);
  const [category, setCategory] = useState('');
  const [district, setDistrict] = useState('');
  const [page, setPage] = useState(1);
  const limit = 15;

  // Modal inspection & status update
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [officerStatus, setOfficerStatus] = useState('Pending');
  const [officerNotes, setOfficerNotes] = useState('');
  const [savingStatus, setSavingStatus] = useState(false);

  // AI Insight
  const [insight, setInsight] = useState(null);
  const [insightLoading, setInsightLoading] = useState(false);

  useEffect(() => {
    document.title = "View All Complaints | GeoAI Rural Governance";
    fetchComplaints();
  }, [status, category, district, page]);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const params = { page, limit };
      if (status && status !== 'All') params.status = status;
      if (category) params.category = category;
      if (district) params.district = district;
      if (search.trim()) params.search = search.trim();

      const res = await complaintService.getAll(params);
      if (res.data?.success) {
        setComplaints(res.data.complaints || []);
        setTotalCount(res.data.pagination?.total || res.data.complaints?.length || 0);
      }
    } catch (err) {
      console.error("Failed to load complaints:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    fetchComplaints();
  };

  const handleResetFilters = () => {
    setSearch('');
    setStatus('All');
    setCategory('');
    setDistrict('');
    setPage(1);
  };

  const openModal = (c) => {
    setSelectedComplaint(c);
    setOfficerStatus(c.status || 'Pending');
    setOfficerNotes(c.officerNotes || '');
    setInsight(null);
  };

  const handleGenerateAI = async () => {
    if (!selectedComplaint) return;
    try {
      setInsightLoading(true);
      const res = await aiService.getComplaintInsight(selectedComplaint._id || selectedComplaint.complaintId);
      if (res.data?.success) {
        setInsight(res.data.insight);
      }
    } catch (err) {
      toast(t('govDashboard.aiInsightError', 'Failed to generate AI advice.'), 'error');
    } finally {
      setInsightLoading(false);
    }
  };

  const handleSaveStatus = async (e) => {
    e.preventDefault();
    if (!selectedComplaint) return;
    try {
      setSavingStatus(true);
      const res = await complaintService.updateStatus(selectedComplaint._id, {
        status: officerStatus,
        officerNotes: officerNotes.trim()
      });
      if (res.data?.success) {
        toast(`${t('govDashboard.statusUpdatedSuccess', 'Complaint updated to')} ${officerStatus}.`, 'success');
        setSelectedComplaint(res.data.complaint);
        fetchComplaints();
      }
    } catch (err) {
      toast(t('govDashboard.statusUpdateError', 'Failed to update status.'), 'error');
    } finally {
      setSavingStatus(false);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Page Header */}
      <div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-green-800 bg-green-100 px-2.5 py-0.5 rounded-full">
          {t('viewComplaints.tag')}
        </span>
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">
          {t('viewComplaints.title')}
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
          {t('viewComplaints.subtitle')}
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4">
        
        {/* Search Input Row */}
        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('viewComplaints.searchPlaceholder')}
              className="w-full text-xs sm:text-sm rounded-xl border border-gray-300 pl-10 pr-4 py-2.5 text-gray-900 focus:ring-2 focus:ring-green-500"
            />
            <Search size={16} className="absolute left-3.5 top-3 text-gray-400" />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 bg-green-800 hover:bg-green-900 text-white font-semibold text-xs rounded-xl shadow-xs"
          >
            {t('viewComplaints.searchBtn')}
          </button>
        </form>

        {/* Dropdown Filters */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-gray-100">
          <div>
            <label className="block text-[11px] font-semibold text-gray-500 mb-1">{t('viewComplaints.statusFilter')}</label>
            <select
              value={status}
              onChange={(e) => { setStatus(e.target.value); setPage(1); }}
              className="w-full text-xs rounded-lg border border-gray-300 px-3 py-2 bg-white text-gray-800 focus:ring-2 focus:ring-green-500"
            >
              <option value="All">{t('viewComplaints.allStatuses')}</option>
              <option value="Pending">{tStatus('Pending')}</option>
              <option value="In Progress">{tStatus('In Progress')}</option>
              <option value="Resolved">{tStatus('Resolved')}</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-gray-500 mb-1">{t('viewComplaints.categoryFilter')}</label>
            <select
              value={category}
              onChange={(e) => { setCategory(e.target.value); setPage(1); }}
              className="w-full text-xs rounded-lg border border-gray-300 px-3 py-2 bg-white text-gray-800 focus:ring-2 focus:ring-green-500"
            >
              <option value="">{t('viewComplaints.allCategories')}</option>
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{tCategory ? tCategory(cat) : cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-gray-500 mb-1">{t('viewComplaints.districtFilter')}</label>
            <select
              value={district}
              onChange={(e) => { setDistrict(e.target.value); setPage(1); }}
              className="w-full text-xs rounded-lg border border-gray-300 px-3 py-2 bg-white text-gray-800 focus:ring-2 focus:ring-green-500"
            >
              <option value="">{t('viewComplaints.allDistricts')}</option>
              {apDistricts.map(d => (
                <option key={d.name} value={d.name}>{tDistrict ? tDistrict(d.name) : d.name}</option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="button"
              onClick={handleResetFilters}
              className="w-full py-2 px-3 text-xs text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-lg font-medium border border-gray-200 flex items-center justify-center gap-1"
            >
              <RotateCcw size={13} /> {t('viewComplaints.resetFilters')}
            </button>
          </div>
        </div>

        <div className="text-xs text-gray-500 pt-1">
          {t('viewComplaints.showingText')} <strong>{complaints.length}</strong> {t('viewComplaints.ofText')} <strong>{totalCount}</strong> {t('viewComplaints.totalFound')}
        </div>
      </div>

      {/* Complaints Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-12"><LoadingSpinner message={t('viewComplaints.fetchingComplaints', 'Fetching complaints from MongoDB...')} /></div>
        ) : complaints.length === 0 ? (
          <div className="py-16 text-center text-xs text-gray-400">
            {t('viewComplaints.noComplaintsFound')}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="bg-green-50/60 border-b border-green-100 text-green-900">
                <tr>
                  <th className="px-4 py-3 text-left font-bold uppercase tracking-wider">{t('viewComplaints.idCol')}</th>
                  <th className="px-4 py-3 text-left font-bold uppercase tracking-wider">{t('viewComplaints.catCol')}</th>
                  <th className="px-4 py-3 text-left font-bold uppercase tracking-wider">{t('viewComplaints.descCol')}</th>
                  <th className="px-4 py-3 text-left font-bold uppercase tracking-wider">{t('viewComplaints.distCol')}</th>
                  <th className="px-4 py-3 text-left font-bold uppercase tracking-wider">{t('viewComplaints.mandalVillageCol')}</th>
                  <th className="px-4 py-3 text-left font-bold uppercase tracking-wider">{t('viewComplaints.dateTimeCol')}</th>
                  <th className="px-4 py-3 text-left font-bold uppercase tracking-wider">{t('viewComplaints.statusCol')}</th>
                  <th className="px-4 py-3 text-right font-bold uppercase tracking-wider">{t('viewComplaints.actionCol')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {complaints.map((c) => (
                  <tr key={c._id} className="hover:bg-green-50/30 transition-colors">
                    <td className="px-4 py-3 font-mono font-bold text-green-800 whitespace-nowrap">{c.complaintId}</td>
                    <td className="px-4 py-3 font-medium text-gray-800 whitespace-nowrap">
                      <span className="flex items-center gap-1.5">
                        {getCategoryIcon(c.category)} {tCategory(c.category)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-600 max-w-xs truncate">{tComplaintDesc ? tComplaintDesc(c.description) : c.description}</td>
                    <td className="px-4 py-3 text-gray-700 whitespace-nowrap">{tDistrict ? tDistrict(c.district) : c.district}</td>
                    <td className="px-4 py-3 text-gray-500 whitespace-nowrap">
                      {tLocation ? tLocation(c.mandal) : (c.mandal || 'N/A')}{c.village ? ` · ${tLocation ? tLocation(c.village) : c.village}` : ''}
                    </td>
                    <td className="px-4 py-3 text-gray-400 whitespace-nowrap">
                      {formatDate(c.date || c.createdAt)} {c.time || ''}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <StatusBadge status={c.status} />
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <button
                        onClick={() => openModal(c)}
                        className="px-2.5 py-1 bg-green-50 text-green-800 hover:bg-green-100 rounded font-semibold inline-flex items-center gap-1"
                      >
                        <Eye size={12} /> {t('viewComplaints.inspectBtn')}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Complaint Inspection Modal */}
      {selectedComplaint && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedComplaint(null)}
          title={`${t('govDashboard.auditModalTitle', 'Grievance Audit')} · ${selectedComplaint.complaintId}`}
          size="xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Col: Details and Status change */}
            <div className="lg:col-span-6 space-y-4">
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{getCategoryIcon(selectedComplaint.category)}</span>
                    <span className="font-bold text-sm text-gray-900">{tCategory ? tCategory(selectedComplaint.category) : selectedComplaint.category}</span>
                  </div>
                  <StatusBadge status={selectedComplaint.status} size="md" />
                </div>
                <p className="text-xs text-gray-800 leading-relaxed pt-1">
                  {tComplaintDesc ? tComplaintDesc(selectedComplaint.description) : selectedComplaint.description}
                </p>
                <div className="pt-2 text-[11px] text-gray-500 border-t border-gray-200/60 space-y-0.5">
                  <p><strong>{t('common.district', 'District')}:</strong> {tDistrict ? tDistrict(selectedComplaint.district) : selectedComplaint.district}</p>
                  <p><strong>{t('common.mandal', 'Mandal / City')}:</strong> {tLocation ? tLocation(selectedComplaint.mandal) : (selectedComplaint.mandal || 'N/A')}</p>
                  <p><strong>{t('common.village', 'Village / Area')}:</strong> {tLocation ? tLocation(selectedComplaint.village) : (selectedComplaint.village || 'N/A')}</p>
                  <p><strong>{t('common.pinCode', 'PIN Code')}:</strong> {selectedComplaint.pinCode || 'N/A'}</p>
                  <p><strong>{t('common.filedOn', 'Filed:')}</strong> {formatDate(selectedComplaint.date || selectedComplaint.createdAt)} {selectedComplaint.time || ''}</p>
                  {selectedComplaint.latitude && selectedComplaint.longitude && (
                    <p className="text-green-700 font-mono">
                      <strong>{t('common.gpsCoordinates', 'GPS Coordinates:')}</strong> {selectedComplaint.latitude.toFixed(4)}, {selectedComplaint.longitude.toFixed(4)} (Geocoded)
                    </p>
                  )}
                </div>
              </div>

              {/* Status form */}
              <form onSubmit={handleSaveStatus} className="p-4 rounded-xl border border-green-200 bg-green-50/40 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-green-950 flex items-center gap-1.5">
                  <Building2 size={14} /> {t('viewComplaints.updateStatusHeading')}
                </h4>

                <div>
                  <label className="block text-[11px] font-semibold text-gray-700 mb-1">{t('viewComplaints.lifecycleLabel')}</label>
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
                  <label className="block text-[11px] font-semibold text-gray-700 mb-1">{t('viewComplaints.progressNotesLabel')}</label>
                  <textarea
                    rows={3}
                    value={officerNotes}
                    onChange={(e) => setOfficerNotes(e.target.value)}
                    placeholder={t('viewComplaints.progressNotesPlaceholder')}
                    className="w-full text-xs rounded-lg border border-gray-300 p-2.5 text-gray-800 focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={savingStatus}
                    className="px-4 py-2 bg-green-800 hover:bg-green-900 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 disabled:opacity-60"
                  >
                    {savingStatus ? t('common.saving', 'Saving...') : t('viewComplaints.updateStatusBtn')}
                  </button>
                </div>
              </form>
            </div>

            {/* Right Col: AI Decision Assistant */}
            <div className="lg:col-span-6 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                  <Sparkles size={14} className="text-green-700" /> {t('viewComplaints.aiDecisionSupportHeading')}
                </h4>
                {!insight && (
                  <button
                    type="button"
                    onClick={handleGenerateAI}
                    disabled={insightLoading}
                    className="px-3 py-1 bg-green-800 hover:bg-green-900 text-white rounded-lg text-xs font-semibold flex items-center gap-1"
                  >
                    <Sparkles size={12} /> {insightLoading ? t('govDashboard.analyzing', 'Analyzing...') : t('viewComplaints.generateAdviceBtn')}
                  </button>
                )}
              </div>

              {insight ? (
                <AIInsightCard insight={insight} />
              ) : (
                <div className="p-8 border border-dashed border-gray-200 rounded-xl text-center text-xs text-gray-400 bg-gray-50 space-y-2">
                  <Sparkles size={24} className="mx-auto text-gray-300" />
                  <p className="font-semibold text-gray-700">{t('viewComplaints.aiTriageReady')}</p>
                  <p className="text-[11px] max-w-xs mx-auto">
                    {t('viewComplaints.aiTriageDesc')}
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
