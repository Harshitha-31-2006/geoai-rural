import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  FileText, 
  MapPin, 
  Calendar, 
  Clock, 
  ThumbsUp, 
  MessageSquare, 
  Send, 
  AlertCircle, 
  PlusCircle, 
  Building2 
} from 'lucide-react';
import complaintService from '../../services/complaintService';
import LoadingSpinner from '../../components/LoadingSpinner';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';
import { useToast } from '../../components/Toast';
import { formatDate, getCategoryIcon } from '../../utils/helpers';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

export default function MyComplaints() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeStatus = searchParams.get('status') || 'All';
  const detailParamId = searchParams.get('id');

  const { user } = useAuth();
  const { toast } = useToast();
  const { t, tCategory, tStatus, tComplaintDesc, tDistrict, tLocation } = useLanguage();

  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  // Reply & Like state inside detail modal
  const [replies, setReplies] = useState([]);
  const [repliesLoading, setRepliesLoading] = useState(false);
  const [replyMessage, setReplyMessage] = useState('');
  const [submittingReply, setSubmittingReply] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    document.title = "My Complaints | GeoAI Rural Governance";
    fetchMyComplaints();
  }, [activeStatus]);

  const fetchMyComplaints = async () => {
    try {
      setLoading(true);
      const params = {};
      if (activeStatus && activeStatus !== 'All') {
        params.status = activeStatus;
      }
      const res = await complaintService.getMy(params);
      if (res.data?.success) {
        setComplaints(res.data.complaints || []);
        // If query has specific complaint id, auto-open detail modal
        if (detailParamId) {
          const found = res.data.complaints.find(c => c._id === detailParamId);
          if (found) openDetailModal(found);
        }
      }
    } catch (err) {
      console.error("Failed to load complaints:", err);
    } finally {
      setLoading(false);
    }
  };

  const openDetailModal = async (complaint) => {
    setSelectedComplaint(complaint);
    setLikesCount(complaint.likeCount || complaint.likes?.length || 0);
    setIsLiked(complaint.likes?.some(uid => uid.toString() === user?.id?.toString() || uid === user?._id));
    fetchReplies(complaint._id);
  };

  const fetchReplies = async (id) => {
    try {
      setRepliesLoading(true);
      const res = await complaintService.getReplies(id);
      if (res.data?.success) {
        setReplies(res.data.replies || []);
      }
    } catch (err) {
      console.error("Failed to load replies:", err);
    } finally {
      setRepliesLoading(false);
    }
  };

  const handleLike = async () => {
    if (!selectedComplaint) return;
    try {
      const res = await complaintService.like(selectedComplaint._id);
      if (res.data?.success) {
        setIsLiked(res.data.liked);
        setLikesCount(res.data.likeCount);
      }
    } catch (err) {
      console.error("Failed to toggle like:", err);
    }
  };

  const handleSendReply = async (e) => {
    e.preventDefault();
    if (!replyMessage.trim() || !selectedComplaint) return;

    try {
      setSubmittingReply(true);
      const res = await complaintService.addReply(selectedComplaint._id, replyMessage.trim());
      if (res.data?.success) {
        setReplyMessage('');
        toast(t('auth.replyPostedSuccess', 'Reply posted successfully.'), 'success');
        fetchReplies(selectedComplaint._id);
      }
    } catch (err) {
      toast(t('auth.replyPostError', 'Failed to post reply.'), 'error');
    } finally {
      setSubmittingReply(false);
    }
  };

  const filterTabs = ['All', 'Pending', 'In Progress', 'Resolved'];

  return (
    <div className="space-y-6">
      
      {/* Page Title & Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
            {t('myComplaints.title', 'My Registered Complaints')}
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            {t('myComplaints.subtitle', 'Monitor real-time updates and field action taken on your submitted grievances.')}
          </p>
        </div>

        <Link
          to="/citizen/submit"
          className="px-4 py-2 rounded-xl bg-green-800 hover:bg-green-900 text-white text-xs font-semibold shadow-sm transition-colors flex items-center justify-center gap-1.5 self-start sm:self-auto"
        >
          <PlusCircle size={15} /> {t('myComplaints.submitAnother', 'Submit Another Issue')}
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 border-b border-gray-200 pb-2 overflow-x-auto">
        {filterTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setSearchParams(tab === 'All' ? {} : { status: tab })}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
              activeStatus === tab
                ? 'bg-green-800 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            {tab === 'All' ? t('common.all', 'All') : (tStatus ? tStatus(tab) : tab)}
          </button>
        ))}
      </div>

      {/* Complaints List */}
      {loading ? (
        <div className="py-12"><LoadingSpinner message={t('myComplaints.loadingText', 'Loading your complaints from MongoDB...')} /></div>
      ) : complaints.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center shadow-sm">
          <div className="text-4xl mb-3">📭</div>
          <h3 className="text-base font-bold text-gray-800">{t('myComplaints.noComplaintsTitle', 'No complaints found')}</h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto mt-1">
            {activeStatus === 'All'
              ? t('myComplaints.noComplaintsAll', 'You have not submitted any village grievances yet.')
              : `${t('myComplaints.noComplaintsStatus', 'No complaints found with status')} "${tStatus ? tStatus(activeStatus) : activeStatus}".`}
          </p>
          <Link
            to="/citizen/submit"
            className="inline-flex items-center gap-1.5 mt-4 px-4 py-2 rounded-lg bg-green-800 text-white text-xs font-semibold hover:bg-green-900"
          >
            <PlusCircle size={14} /> {t('myComplaints.submitNewBtn', 'Submit New Complaint')}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {complaints.map((c) => (
            <div
              key={c._id}
              onClick={() => openDetailModal(c)}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-green-300 p-5 cursor-pointer transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="text-lg">{getCategoryIcon(c.category)}</span>
                    <span className="text-xs font-bold text-gray-800 uppercase tracking-wide">
                      {tCategory ? tCategory(c.category) : c.category}
                    </span>
                  </div>
                  <StatusBadge status={c.status} />
                </div>

                <p className="font-mono text-[11px] text-green-700 font-semibold mb-2">
                  {c.complaintId}
                </p>

                <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed mb-3">
                  {tComplaintDesc ? tComplaintDesc(c.description) : c.description}
                </p>
              </div>

              <div className="pt-3 border-t border-gray-50 flex items-center justify-between text-[11px] text-gray-400">
                <span className="flex items-center gap-1">
                  <MapPin size={12} /> {c.village ? `${tLocation ? tLocation(c.village) : c.village}, ` : ''}{tDistrict ? tDistrict(c.district) : c.district}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar size={12} /> {formatDate(c.date || c.createdAt)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Complaint Detail Modal */}
      {selectedComplaint && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedComplaint(null)}
          title={`${t('myComplaints.detailsTitle', 'Complaint Details')} · ${selectedComplaint.complaintId}`}
          size="lg"
        >
          <div className="space-y-5">
            {/* Header meta */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xl">{getCategoryIcon(selectedComplaint.category)}</span>
                  <span className="font-bold text-sm text-gray-900">{tCategory ? tCategory(selectedComplaint.category) : selectedComplaint.category}</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {t('myComplaints.registeredOn', 'Registered on')} {formatDate(selectedComplaint.date || selectedComplaint.createdAt)} {selectedComplaint.time ? `${t('myComplaints.atTime', 'at')} ${selectedComplaint.time}` : ''}
                </p>
              </div>
              <StatusBadge status={selectedComplaint.status} size="md" />
            </div>

            {/* Description */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">
                {t('myComplaints.descHeading', 'Grievance Description')}
              </h4>
              <p className="text-xs sm:text-sm text-gray-800 leading-relaxed bg-white p-3.5 rounded-xl border border-gray-100">
                {tComplaintDesc ? tComplaintDesc(selectedComplaint.description) : selectedComplaint.description}
              </p>
            </div>

            {/* Location Hierarchy */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">
                {t('myComplaints.locationHeading', 'Geographic Location')}
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div className="bg-gray-50 p-2.5 rounded-lg border border-gray-100">
                  <p className="text-[10px] text-gray-400">{t('myComplaints.district', 'District')}</p>
                  <p className="font-semibold text-gray-800">{tDistrict ? tDistrict(selectedComplaint.district) : selectedComplaint.district}</p>
                </div>
                <div className="bg-gray-50 p-2.5 rounded-lg border border-gray-100">
                  <p className="text-[10px] text-gray-400">{t('myComplaints.mandal', 'Mandal / City')}</p>
                  <p className="font-semibold text-gray-800">{tLocation ? tLocation(selectedComplaint.mandal) : (selectedComplaint.mandal || 'N/A')}</p>
                </div>
                <div className="bg-gray-50 p-2.5 rounded-lg border border-gray-100">
                  <p className="text-[10px] text-gray-400">{t('myComplaints.village', 'Village / Area')}</p>
                  <p className="font-semibold text-gray-800">{tLocation ? tLocation(selectedComplaint.village) : (selectedComplaint.village || 'N/A')}</p>
                </div>
                <div className="bg-gray-50 p-2.5 rounded-lg border border-gray-100">
                  <p className="text-[10px] text-gray-400">{t('myComplaints.pinCode', 'PIN Code')}</p>
                  <p className="font-semibold text-gray-800">{selectedComplaint.pinCode || 'N/A'}</p>
                </div>
              </div>
            </div>

            {/* Officer Notes if updated */}
            {selectedComplaint.officerNotes && (
              <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200">
                <div className="flex items-center gap-1.5 text-xs font-bold text-blue-900 mb-1">
                  <Building2 size={14} /> {t('myComplaints.officerRemarksHeading', 'Official Officer Remarks')}
                </div>
                <p className="text-xs text-blue-800 leading-relaxed">
                  {selectedComplaint.officerNotes}
                </p>
                {selectedComplaint.lastUpdatedAt && (
                  <p className="text-[10px] text-blue-600 mt-2">
                    {t('myComplaints.updatedOn', 'Updated on')} {formatDate(selectedComplaint.lastUpdatedAt)}
                  </p>
                )}
              </div>
            )}

            {/* Like and Engagement */}
            <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
              <button
                type="button"
                onClick={handleLike}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  isLiked
                    ? 'bg-green-100 border-green-300 text-green-800'
                    : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <ThumbsUp size={13} className={isLiked ? 'fill-green-800 text-green-800' : ''} />
                <span>{likesCount} {likesCount === 1 ? t('myComplaints.support', 'Support') : t('myComplaints.supports', 'Supports')}</span>
              </button>

              <span className="text-xs text-gray-400 flex items-center gap-1">
                <MessageSquare size={13} /> {replies.length} {t('myComplaints.replies', 'Replies')}
              </span>
            </div>

            {/* Replies section */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700">
                {t('myComplaints.repliesHeading', 'Official Updates & Remarks')}
              </h4>

              {repliesLoading ? (
                <div className="py-4 text-center text-xs text-gray-400">{t('myComplaints.loadingReplies', 'Loading replies...')}</div>
              ) : replies.length === 0 ? (
                <p className="text-xs text-gray-400 italic bg-gray-50 p-3 rounded-lg">
                  {t('myComplaints.noRepliesYet', 'No comments yet. Government teams will post follow-up remarks here.')}
                </p>
              ) : (
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {replies.map((r) => (
                    <div key={r._id} className="p-3 rounded-lg bg-gray-50 border border-gray-100 text-xs">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-gray-800 flex items-center gap-1.5">
                          {r.userName}
                          {r.userRole === 'government' && (
                            <span className="px-1.5 py-0.2 rounded bg-green-100 text-green-800 text-[10px] font-bold">
                              {t('myComplaints.officialBadge', 'Official')}
                            </span>
                          )}
                        </span>
                        <span className="text-[10px] text-gray-400">{formatDate(r.createdAt)}</span>
                      </div>
                      <p className="text-gray-700 leading-relaxed">{r.message}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Add Reply Input */}
              <form onSubmit={handleSendReply} className="flex gap-2 pt-2">
                <input
                  type="text"
                  required
                  value={replyMessage}
                  onChange={(e) => setReplyMessage(e.target.value)}
                  placeholder={t('myComplaints.replyPlaceholder', 'Post a follow-up query or remark...')}
                  className="flex-1 text-xs rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:ring-2 focus:ring-green-500"
                />
                <button
                  type="submit"
                  disabled={submittingReply}
                  className="px-4 py-2 bg-green-800 text-white rounded-lg text-xs font-semibold hover:bg-green-900 flex items-center gap-1 disabled:opacity-60"
                >
                  <Send size={12} /> {t('myComplaints.postBtn', 'Post')}
                </button>
              </form>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
