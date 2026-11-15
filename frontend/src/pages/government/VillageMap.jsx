import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  MapPin, 
  Filter, 
  Layers, 
  Navigation, 
  Building2, 
  Sparkles, 
  Eye, 
  CheckCircle2, 
  AlertCircle,
  Search,
  RotateCcw
} from 'lucide-react';
import MapView from '../../components/MapView';
import Modal from '../../components/Modal';
import StatusBadge from '../../components/StatusBadge';
import AIInsightCard from '../../components/AIInsightCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import api from '../../services/api';
import complaintService from '../../services/complaintService';
import aiService from '../../services/aiService';
import { apDistricts } from '../../data/apDistricts';
import { useToast } from '../../components/Toast';
import { formatDate, getCategoryIcon } from '../../utils/helpers';
import { useLanguage } from '../../context/LanguageContext';

const CATEGORIES = ['Water Supply', 'Road Problems', 'Sanitation & Drainage', 'Electricity', 'Healthcare', 'Education', 'Public Issues', 'Other'];

export default function VillageMap() {
  const [searchParams, setSearchParams] = useSearchParams();
  const districtQuery = searchParams.get('district') || '';

  const { toast } = useToast();
  const { t, tCategory, tStatus, tComplaintDesc, tDistrict, tLocation } = useLanguage();

  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [selectedDistrict, setSelectedDistrict] = useState(districtQuery);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [searchId, setSearchId] = useState('');

  // Selected complaint detail modal
  const [activeComplaint, setActiveComplaint] = useState(null);
  const [officerStatus, setOfficerStatus] = useState('Pending');
  const [officerNotes, setOfficerNotes] = useState('');
  const [savingStatus, setSavingStatus] = useState(false);
  
  // AI insight inside modal
  const [insight, setInsight] = useState(null);
  const [insightLoading, setInsightLoading] = useState(false);

  useEffect(() => {
    document.title = "Andhra Pradesh Village GIS Map | GeoAI Rural";
    fetchMapComplaints();
  }, [selectedDistrict, selectedCategory, selectedStatus]);

  useEffect(() => {
    if (districtQuery) {
      setSelectedDistrict(districtQuery);
    }
  }, [districtQuery]);

  const fetchMapComplaints = async () => {
    try {
      setLoading(true);
      const params = {};
      if (selectedDistrict) params.district = selectedDistrict;
      if (selectedCategory) params.category = selectedCategory;
      if (selectedStatus && selectedStatus !== 'All') params.status = selectedStatus;

      const res = await api.get('/map/complaints', { params });
      if (res.data?.success) {
        setComplaints(res.data.complaints || []);
      }
    } catch (err) {
      console.error("Failed to fetch map complaints:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkerClick = (c) => {
    setActiveComplaint(c);
    setOfficerStatus(c.status || 'Pending');
    setOfficerNotes(c.officerNotes || '');
    setInsight(null);
  };

  const handleGenerateAI = async () => {
    if (!activeComplaint) return;
    try {
      setInsightLoading(true);
      const res = await aiService.getComplaintInsight(activeComplaint._id || activeComplaint.complaintId);
      if (res.data?.success) {
        setInsight(res.data.insight);
      }
    } catch (err) {
      toast(t('govDashboard.aiInsightError', 'Failed to generate AI advice.'), 'error');
    } finally {
      setInsightLoading(false);
    }
  };

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    if (!activeComplaint) return;
    try {
      setSavingStatus(true);
      const res = await complaintService.updateStatus(activeComplaint._id, {
        status: officerStatus,
        officerNotes: officerNotes.trim()
      });
      if (res.data?.success) {
        toast(`${t('govDashboard.statusUpdatedSuccess', 'Complaint marked as')} ${officerStatus}.`, 'success');
        setActiveComplaint(res.data.complaint);
        fetchMapComplaints();
      }
    } catch (err) {
      toast(t('govDashboard.statusUpdateError', 'Failed to update status.'), 'error');
    } finally {
      setSavingStatus(false);
    }
  };

  // Client-side quick filter for ID search
  const displayedComplaints = complaints.filter(c => {
    if (!searchId.trim()) return true;
    return c.complaintId?.toLowerCase().includes(searchId.trim().toLowerCase()) ||
           c.village?.toLowerCase().includes(searchId.trim().toLowerCase());
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-green-800 bg-green-100 px-2.5 py-0.5 rounded-full">
            {t('villageMap.tag', 'GIS Problem Visualization')}
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">
            {t('villageMap.title', 'Village Map')}
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            {t('villageMap.subtitle', 'View every reported issue across Andhra Pradesh with real geocoded coordinates.')}
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-3 bg-white px-3.5 py-2 rounded-xl border border-gray-100 shadow-xs text-xs">
          <span className="font-semibold text-gray-600 text-[11px]">{t('villageMap.legend', 'Legend:')}</span>
          <span className="flex items-center gap-1.5 text-gray-700">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 ring-2 ring-white shadow-xs"></span> {tStatus('Pending')}
          </span>
          <span className="flex items-center gap-1.5 text-gray-700">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 ring-2 ring-white shadow-xs"></span> {tStatus('In Progress')}
          </span>
          <span className="flex items-center gap-1.5 text-gray-700">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 ring-2 ring-white shadow-xs"></span> {tStatus('Resolved')}
          </span>
        </div>
      </div>

      {/* Control / Filter Bar */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm grid grid-cols-1 sm:grid-cols-4 gap-3">
        {/* District */}
        <div>
          <label className="block text-[11px] font-semibold text-gray-500 mb-1">{t('villageMap.districtDrilldown', 'District Drilldown')}</label>
          <select
            value={selectedDistrict}
            onChange={(e) => {
              setSelectedDistrict(e.target.value);
              setSearchParams(e.target.value ? { district: e.target.value } : {});
            }}
            className="w-full text-xs rounded-lg border border-gray-300 px-3 py-2 bg-white text-gray-800 focus:ring-2 focus:ring-green-500 font-medium"
          >
            <option value="">{t('villageMap.allAndhraPradesh', 'All Andhra Pradesh')}</option>
            {apDistricts.map(d => (
              <option key={d.name} value={d.name}>{tDistrict ? tDistrict(d.name) : d.name}</option>
            ))}
          </select>
        </div>

        {/* Category */}
        <div>
          <label className="block text-[11px] font-semibold text-gray-500 mb-1">{t('villageMap.problemCategory', 'Problem Category')}</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full text-xs rounded-lg border border-gray-300 px-3 py-2 bg-white text-gray-800 focus:ring-2 focus:ring-green-500"
          >
            <option value="">{t('villageMap.allCategories', 'All Categories')}</option>
            {CATEGORIES.map(c => (
              <option key={c} value={c}>{tCategory ? tCategory(c) : c}</option>
            ))}
          </select>
        </div>

        {/* Status */}
        <div>
          <label className="block text-[11px] font-semibold text-gray-500 mb-1">{t('villageMap.statusFilter', 'Status Filter')}</label>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full text-xs rounded-lg border border-gray-300 px-3 py-2 bg-white text-gray-800 focus:ring-2 focus:ring-green-500"
          >
            <option value="All">{t('villageMap.allStatuses', 'All Statuses')}</option>
            <option value="Pending">{t('villageMap.pendingOnly', 'Pending Only')}</option>
            <option value="In Progress">{t('villageMap.inProgressOnly', 'In Progress Only')}</option>
            <option value="Resolved">{t('villageMap.resolvedOnly', 'Resolved Only')}</option>
          </select>
        </div>

        {/* Search by ID / Village */}
        <div>
          <label className="block text-[11px] font-semibold text-gray-500 mb-1">{t('villageMap.searchMarker', 'Search Marker')}</label>
          <div className="relative">
            <input
              type="text"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              placeholder={t('villageMap.searchMarkerPlaceholder', 'Filter by ID or Village...')}
              className="w-full text-xs rounded-lg border border-gray-300 pl-8 pr-3 py-2 text-gray-800 focus:ring-2 focus:ring-green-500"
            />
            <Search size={13} className="absolute left-2.5 top-2.5 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Map Canvas */}
      <div className="bg-white rounded-2xl p-2 border border-gray-100 shadow-sm relative">
        {loading && (
          <div className="absolute inset-0 z-10 bg-white/70 backdrop-blur-xs flex items-center justify-center rounded-2xl">
            <LoadingSpinner message={t('villageMap.renderingMap', 'Rendering GIS map markers...')} />
          </div>
        )}

        <MapView
          complaints={displayedComplaints}
          selectedDistrict={selectedDistrict}
          onMarkerClick={handleMarkerClick}
          height="620px"
        />

        <div className="p-3 bg-gray-50 rounded-b-xl border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500">
          <span>
            {t('villageMap.displayingCount', 'Displaying')} <strong>{displayedComplaints.length}</strong> {t('villageMap.markersOnGrid', 'geocoded issue markers on the Andhra Pradesh map grid.')}
          </span>
          {selectedDistrict && (
            <button
              onClick={() => {
                setSelectedDistrict('');
                setSearchParams({});
              }}
              className="text-green-800 font-semibold hover:underline"
            >
              {t('villageMap.resetFullView', 'Reset to Full Andhra Pradesh View')}
            </button>
          )}
        </div>
      </div>

      {/* Detailed Modal from Marker */}
      {activeComplaint && (
        <Modal
          isOpen={true}
          onClose={() => setActiveComplaint(null)}
          title={`${t('villageMap.detailsTitle', 'GIS Location Details')} · ${activeComplaint.complaintId}`}
          size="xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Col: Location, Description & Status Update */}
            <div className="lg:col-span-6 space-y-4">
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{getCategoryIcon(activeComplaint.category)}</span>
                    <span className="font-bold text-sm text-gray-900">{tCategory ? tCategory(activeComplaint.category) : activeComplaint.category}</span>
                  </div>
                  <StatusBadge status={activeComplaint.status} size="md" />
                </div>
                <p className="text-xs text-gray-800 leading-relaxed pt-1">
                  {tComplaintDesc ? tComplaintDesc(activeComplaint.description) : activeComplaint.description}
                </p>
                <div className="pt-2 text-[11px] text-gray-600 border-t border-gray-200/60 space-y-1">
                  <p><strong>{t('common.district', 'District')}:</strong> {tDistrict ? tDistrict(activeComplaint.district) : activeComplaint.district}</p>
                  <p><strong>{t('common.mandal', 'Mandal / City')}:</strong> {tLocation ? tLocation(activeComplaint.mandal) : (activeComplaint.mandal || 'N/A')}</p>
                  <p><strong>{t('common.village', 'Village / Area')}:</strong> {tLocation ? tLocation(activeComplaint.village) : (activeComplaint.village || 'N/A')}</p>
                  <p><strong>{t('common.pinCode', 'PIN Code')}:</strong> {activeComplaint.pinCode || 'N/A'}</p>
                  <p><strong>{t('common.reported', 'Reported:')}</strong> {formatDate(activeComplaint.date || activeComplaint.createdAt)}</p>
                  {activeComplaint.status === 'Resolved' && activeComplaint.resolvedAt && (
                    <p className="text-green-800 font-medium">
                      <strong>{t('common.resolvedOn', 'Resolved On:')}</strong> {formatDate(activeComplaint.resolvedAt)}
                    </p>
                  )}
                  {activeComplaint.latitude && activeComplaint.longitude && (
                    <div className="pt-2 flex items-center gap-3">
                      <a
                        href={`https://www.google.com/maps/dir/?api=1&destination=${activeComplaint.latitude},${activeComplaint.longitude}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 font-semibold hover:bg-blue-100 text-xs"
                      >
                        <Navigation size={13} /> {t('villageMap.getDirections', 'Get Turn-by-Turn Directions')}
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* Status Update Form for Officer */}
              <form onSubmit={handleStatusUpdate} className="p-4 rounded-xl border border-green-200 bg-green-50/40 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-green-950 flex items-center gap-1.5">
                  <Building2 size={14} /> {t('viewComplaints.updateStatusHeading', 'Update Official Status')}
                </h4>

                <div>
                  <label className="block text-[11px] font-semibold text-gray-700 mb-1">{t('common.status', 'Status')}</label>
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
                  <label className="block text-[11px] font-semibold text-gray-700 mb-1">{t('villageMap.fieldNotesLabel', 'Field Inspection / Resolution Notes')}</label>
                  <textarea
                    rows={3}
                    value={officerNotes}
                    onChange={(e) => setOfficerNotes(e.target.value)}
                    placeholder={t('villageMap.fieldNotesPlaceholder', 'Enter dispatch notes, contractor actions, or completion status...')}
                    className="w-full text-xs rounded-lg border border-gray-300 p-2.5 text-gray-800 focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={savingStatus}
                    className="px-4 py-2 bg-green-800 hover:bg-green-900 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 disabled:opacity-60"
                  >
                    {savingStatus ? t('common.updating', 'Updating...') : t('villageMap.saveUpdateBtn', 'Save & Update')}
                  </button>
                </div>
              </form>
            </div>

            {/* Right Col: AI Decision Engine */}
            <div className="lg:col-span-6 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                  <Sparkles size={14} className="text-green-700" /> {t('viewComplaints.aiDecisionSupportHeading', 'AI Decision Support')}
                </h4>
                {!insight && (
                  <button
                    type="button"
                    onClick={handleGenerateAI}
                    disabled={insightLoading}
                    className="px-3 py-1 bg-green-800 hover:bg-green-900 text-white rounded-lg text-xs font-semibold flex items-center gap-1"
                  >
                    <Sparkles size={12} /> {insightLoading ? t('govDashboard.analyzing', 'Analyzing...') : t('viewComplaints.generateAdviceBtn', 'Generate Advice')}
                  </button>
                )}
              </div>

              {insight ? (
                <AIInsightCard insight={insight} />
              ) : (
                <div className="p-8 border border-dashed border-gray-200 rounded-xl text-center text-xs text-gray-400 bg-gray-50 space-y-2">
                  <Sparkles size={24} className="mx-auto text-gray-300" />
                  <p className="font-semibold text-gray-700">{t('villageMap.aiAssistantReady', 'AI Assistant Ready')}</p>
                  <p className="text-[11px] max-w-xs mx-auto">
                    {t('villageMap.aiAssistantReadyDesc', 'Generate structured causes, inspection directions, and resolution protocol for this issue.')}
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
