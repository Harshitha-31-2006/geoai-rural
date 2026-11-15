import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Send, 
  MapPin, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  Calendar,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { apDistricts } from '../../data/apDistricts';
import complaintService from '../../services/complaintService';
import { useToast } from '../../components/Toast';
import Modal from '../../components/Modal';
import { useLanguage } from '../../context/LanguageContext';

const CATEGORIES = [
  'Water Supply',
  'Road Problems',
  'Sanitation & Drainage',
  'Electricity',
  'Healthcare',
  'Education',
  'Public Issues',
  'Other'
];

export default function SubmitComplaint() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { t, tCategory, tStatus, tDistrict } = useLanguage();

  const [category, setCategory] = useState('');
  const [customCategory, setCustomCategory] = useState('');
  const [description, setDescription] = useState('');
  const [district, setDistrict] = useState('');
  const [mandal, setMandal] = useState('');
  const [village, setVillage] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [dateOption, setDateOption] = useState('auto'); // 'auto' | 'manual'
  const [customDate, setCustomDate] = useState(new Date().toISOString().split('T')[0]);
  
  const [availableMandals, setAvailableMandals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successComplaint, setSuccessComplaint] = useState(null);

  useEffect(() => {
    document.title = "Submit Village Complaint | GeoAI Rural Governance";
  }, []);

  // When district changes, update mandals list
  const handleDistrictChange = (e) => {
    const selected = e.target.value;
    setDistrict(selected);
    setMandal('');
    setVillage('');
    const found = apDistricts.find(d => d.name === selected);
    setAvailableMandals(found ? found.mandals : []);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!category) {
      setError(t('submitComplaint.errors.categoryRequired', 'Please select a problem category.'));
      return;
    }
    if (category === 'Other' && !customCategory.trim()) {
      setError(t('submitComplaint.errors.customCategoryRequired', 'Please specify the custom category.'));
      return;
    }
    if (!description.trim() || description.trim().length < 20) {
      setError(t('submitComplaint.errors.descLength', 'Problem description must be at least 20 characters.'));
      return;
    }
    if (!district) {
      setError(t('submitComplaint.errors.districtRequired', 'Please select an Andhra Pradesh district.'));
      return;
    }
    if (!mandal) {
      setError(t('submitComplaint.errors.mandalRequired', 'Please select or specify the Mandal / City.'));
      return;
    }
    if (!village.trim()) {
      setError(t('submitComplaint.errors.villageRequired', 'Please specify the Village or Area name.'));
      return;
    }
    if (pinCode && !/^\d{6}$/.test(pinCode.trim())) {
      setError(t('submitComplaint.errors.pinInvalid', 'PIN Code must be a valid 6-digit number.'));
      return;
    }

    const payload = {
      category,
      customCategory: category === 'Other' ? customCategory.trim() : undefined,
      description: description.trim(),
      state: 'Andhra Pradesh',
      district,
      mandal,
      city: mandal,
      village: village.trim(),
      area: village.trim(),
      pinCode: pinCode.trim(),
      date: dateOption === 'manual' ? customDate : new Date().toISOString()
    };

    try {
      setLoading(true);
      const res = await complaintService.create(payload);
      if (res.data?.success) {
        toast(t('submitComplaint.submitSuccess', 'Complaint submitted successfully and queued for GIS geocoding!'), 'success');
        setSuccessComplaint(res.data.complaint);
      }
    } catch (err) {
      const msg = err.response?.data?.message || t('submitComplaint.submitError', 'Failed to submit complaint. Please try again.');
      setError(msg);
      toast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm">
        <span className="text-[11px] font-bold uppercase tracking-wider text-green-800 bg-green-100 px-2.5 py-0.5 rounded-full">
          {t('submitComplaint.tag', 'Citizen Reporting')}
        </span>
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mt-2">
          {t('submitComplaint.title', 'Submit Complaint')}
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-1 leading-relaxed">
          {t('submitComplaint.subtitle', 'Report a village-level problem for Andhra Pradesh government officers to review, verify on GIS map, and deploy response teams.')}
        </p>

        {/* Notice on automated geocoding */}
        <div className="mt-4 p-3 rounded-xl bg-green-50/70 border border-green-200/80 text-xs text-green-900 flex items-start gap-2.5">
          <Sparkles size={16} className="text-green-700 flex-shrink-0 mt-0.5" />
          <span>
            <strong>{t('submitComplaint.smartGeocodingTitle', 'Smart Geocoding:')}</strong> {t('submitComplaint.smartGeocodingDesc', 'You do not need to enter latitude or longitude. The platform will automatically geocode your village, mandal, and district location onto the Andhra Pradesh GIS map in the background.')}
          </span>
        </div>
      </div>

      {/* Form Card */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm">
        {error && (
          <div className="mb-6 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
            <AlertCircle size={16} className="flex-shrink-0 mt-0.5 text-red-500" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Section 1: Problem Category */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-gray-700 mb-2">
              {t('submitComplaint.categoryLabel', 'Problem Category')} <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-medium border text-left transition-all flex items-center justify-between ${
                    category === cat
                      ? 'border-green-700 bg-green-50 text-green-900 font-semibold shadow-xs'
                      : 'border-gray-200 hover:border-gray-300 text-gray-700 bg-white'
                  }`}
                >
                  <span className="truncate">{tCategory(cat)}</span>
                  {category === cat && <CheckCircle2 size={14} className="text-green-700 flex-shrink-0 ml-1" />}
                </button>
              ))}
            </div>

            {category === 'Other' && (
              <div className="mt-3">
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {t('submitComplaint.customCategoryLabel', 'Enter Custom Problem Category')} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value)}
                  placeholder={t('submitComplaint.customCategoryPlaceholder', 'e.g. Village Street Dog Menace / Canal Breach')}
                  className="w-full text-xs sm:text-sm rounded-lg border border-gray-300 px-3.5 py-2.5 text-gray-900 focus:ring-2 focus:ring-green-500"
                />
              </div>
            )}
          </div>

          {/* Section 2: Problem Description */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-gray-700 mb-1">
              {t('submitComplaint.descLabel', 'Problem Description')} <span className="text-red-500">*</span>
            </label>
            <p className="text-[11px] text-gray-400 mb-2">
              {t('submitComplaint.descHelper', 'Please describe what happened, where it happened, when it started, and any critical safety details (min 20 characters).')}
            </p>
            <textarea
              rows={4}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t('submitComplaint.descPlaceholder', 'e.g. Main drinking water supply pipeline near the Panchayat office burst 3 days ago. Water is overflowing into the street and around 80 households in the East ward have zero drinking water supply...')}
              className="w-full text-xs sm:text-sm rounded-xl border border-gray-300 p-3.5 text-gray-900 focus:ring-2 focus:ring-green-500"
            />
            <div className="flex justify-between items-center text-[11px] text-gray-400 mt-1">
              <span>{description.length} {t('submitComplaint.charCount', 'characters')}</span>
              {description.length < 20 && <span className="text-amber-600">{t('submitComplaint.needMin20', 'Need at least 20 chars')}</span>}
            </div>
          </div>

          {/* Section 3: Location Hierarchy (AP ONLY) */}
          <div className="pt-4 border-t border-gray-100 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-green-900 flex items-center gap-1.5">
              <MapPin size={14} /> {t('submitComplaint.locationHeading', 'Location Details (Andhra Pradesh)')}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* State (Read-only) */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">{t('submitComplaint.stateLabel', 'State')}</label>
                <input
                  type="text"
                  readOnly
                  value="Andhra Pradesh"
                  className="w-full text-xs sm:text-sm rounded-lg border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-gray-600 cursor-not-allowed font-medium"
                />
              </div>

              {/* District */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {t('submitComplaint.districtLabel', 'District')} <span className="text-red-500">*</span>
                </label>
                <select
                  required
                  value={district}
                  onChange={handleDistrictChange}
                  className="w-full text-xs sm:text-sm rounded-lg border border-gray-300 px-3.5 py-2.5 text-gray-900 focus:ring-2 focus:ring-green-500 bg-white"
                >
                  <option value="">{t('submitComplaint.selectDistrict', 'Select AP District (26 Districts)')}</option>
                  {apDistricts.map((d) => (
                    <option key={d.name} value={d.name}>{tDistrict ? tDistrict(d.name) : d.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Mandal / City */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {t('submitComplaint.mandalLabel', 'Mandal / City')} <span className="text-red-500">*</span>
                </label>
                {availableMandals.length > 0 ? (
                  <select
                    required
                    value={mandal}
                    onChange={(e) => setMandal(e.target.value)}
                    className="w-full text-xs sm:text-sm rounded-lg border border-gray-300 px-3.5 py-2.5 text-gray-900 focus:ring-2 focus:ring-green-500 bg-white"
                  >
                    <option value="">{t('submitComplaint.selectMandal', 'Select Mandal / City')}</option>
                    {availableMandals.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="text"
                    required
                    disabled={!district}
                    value={mandal}
                    onChange={(e) => setMandal(e.target.value)}
                    placeholder={district ? t('submitComplaint.enterMandalPlaceholder', 'Enter Mandal or City name') : t('submitComplaint.selectDistrictFirst', 'Select District first')}
                    className="w-full text-xs sm:text-sm rounded-lg border border-gray-300 px-3.5 py-2.5 text-gray-900 focus:ring-2 focus:ring-green-500 disabled:bg-gray-50"
                  />
                )}
              </div>

              {/* Village / Area */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {t('submitComplaint.villageLabel', 'Village / Area / Landmark')} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  disabled={!mandal}
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                  placeholder={mandal ? "e.g. Chinna Bazar, Near Ramalayam" : t('submitComplaint.selectMandalFirst', 'Select Mandal first')}
                  className="w-full text-xs sm:text-sm rounded-lg border border-gray-300 px-3.5 py-2.5 text-gray-900 focus:ring-2 focus:ring-green-500 disabled:bg-gray-50"
                />
              </div>
            </div>

            {/* PIN Code */}
            <div className="max-w-xs">
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {t('submitComplaint.pinCodeLabel', 'Postal PIN Code (Optional)')}
              </label>
              <input
                type="text"
                maxLength={6}
                value={pinCode}
                onChange={(e) => setPinCode(e.target.value)}
                placeholder={t('submitComplaint.pinCodePlaceholder', 'e.g. 520001')}
                className="w-full text-xs sm:text-sm rounded-lg border border-gray-300 px-3.5 py-2.5 text-gray-900 focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>

          {/* Section 4: Date & Time */}
          <div className="pt-4 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {t('submitComplaint.dateLabel', 'Incident Date')}
              </label>
              <div className="flex items-center gap-3 text-xs">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="dateOption"
                    checked={dateOption === 'auto'}
                    onChange={() => setDateOption('auto')}
                    className="text-green-700 focus:ring-green-500"
                  />
                  <span>{t('submitComplaint.todayRadio', 'Today')} ({new Date().toLocaleDateString('en-IN')})</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="dateOption"
                    checked={dateOption === 'manual'}
                    onChange={() => setDateOption('manual')}
                    className="text-green-700 focus:ring-green-500"
                  />
                  <span>{t('submitComplaint.selectDateRadio', 'Select Date')}</span>
                </label>
              </div>

              {dateOption === 'manual' && (
                <input
                  type="date"
                  max={new Date().toISOString().split('T')[0]}
                  value={customDate}
                  onChange={(e) => setCustomDate(e.target.value)}
                  className="mt-2 w-full text-xs rounded-lg border border-gray-300 px-3 py-1.5"
                />
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {t('submitComplaint.timeLabel', 'Submission Time')}
              </label>
              <div className="flex items-center gap-1.5 text-xs text-gray-500 bg-gray-50 px-3 py-2 rounded-lg border border-gray-200">
                <Clock size={13} className="text-gray-400" />
                <span>{t('submitComplaint.timeHelper', 'Captured automatically upon submission')}</span>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4 border-t border-gray-100 flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 rounded-xl bg-green-800 hover:bg-green-900 text-white font-semibold text-xs sm:text-sm shadow-sm transition-colors flex items-center gap-2 disabled:opacity-60"
            >
              {loading ? t('submitComplaint.submittingBtn', 'Submitting...') : t('submitComplaint.submitBtn', 'Submit Complaint')} <Send size={15} />
            </button>
          </div>
        </form>
      </div>

      {/* Success Modal with Complaint ID */}
      {successComplaint && (
        <Modal
          isOpen={true}
          onClose={() => navigate('/citizen/complaints')}
          title={t('submitComplaint.modalSuccessTitle', 'Complaint Registered Successfully')}
          size="md"
        >
          <div className="text-center py-4 space-y-4">
            <div className="w-14 h-14 rounded-full bg-green-100 text-green-800 flex items-center justify-center mx-auto">
              <CheckCircle2 size={32} />
            </div>

            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold">{t('submitComplaint.trackingIdLabel', 'Your Official Complaint Tracking ID')}</p>
              <p className="text-2xl font-mono font-extrabold text-green-900 mt-1">
                {successComplaint.complaintId}
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 text-left text-xs text-gray-600 space-y-1.5 border border-gray-100">
              <p><strong>{t('viewComplaints.catCol', 'Category')}:</strong> {tCategory ? tCategory(successComplaint.category) : successComplaint.category}</p>
              <p><strong>{t('common.location', 'Location')}:</strong> {successComplaint.district}, {t('common.andhraPradesh', 'Andhra Pradesh')}</p>
              <p><strong>{t('submitComplaint.initialStatusLabel', 'Initial Status:')}</strong> <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-semibold">{tStatus ? tStatus('Pending') : 'Pending'}</span></p>
              <p className="text-gray-400 pt-1 text-[11px]">
                {t('submitComplaint.mappingNotice', 'Our geocoding engine is actively mapping this location onto the Andhra Pradesh GIS grid. An assigned officer will inspect and update the status.')}
              </p>
            </div>

            <div className="flex justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setSuccessComplaint(null);
                  setDescription('');
                  setCategory('');
                  setVillage('');
                  setPinCode('');
                }}
                className="px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-100 rounded-lg"
              >
                {t('submitComplaint.submitAnotherBtn', 'Submit Another Issue')}
              </button>

              <button
                type="button"
                onClick={() => navigate('/citizen/complaints')}
                className="px-5 py-2 text-xs font-semibold text-white bg-green-800 hover:bg-green-900 rounded-lg flex items-center gap-1.5"
              >
                {t('submitComplaint.viewMyComplaintsBtn', 'View My Complaints')} <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
