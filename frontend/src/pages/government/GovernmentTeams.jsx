import React, { useState, useEffect } from 'react';
import { 
  Users, 
  PlusCircle, 
  Filter, 
  Search, 
  Building2, 
  MapPin, 
  Phone, 
  Mail,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import GovernmentTeamCard from '../../components/GovernmentTeamCard';
import Modal from '../../components/Modal';
import LoadingSpinner from '../../components/LoadingSpinner';
import teamService from '../../services/teamService';
import { apDistricts } from '../../data/apDistricts';
import { useToast } from '../../components/Toast';
import { useLanguage } from '../../context/LanguageContext';

const DEPARTMENTS = [
  'Water Resources Department',
  'Roads & Buildings (R&B)',
  'APSPDCL / Electricity',
  'APSSWMS / Sanitation & Panchayat Raj',
  'Health & Family Welfare',
  'School Education',
  'Revenue & District Administration',
  'Rural Development'
];

export default function GovernmentTeams() {
  const { toast } = useToast();
  const { t, tDept, tDistrict } = useLanguage();

  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Create team modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [teamName, setTeamName] = useState('');
  const [department, setDepartment] = useState('');
  const [district, setDistrict] = useState('');
  const [area, setArea] = useState('');
  const [officer, setOfficer] = useState('');
  const [contact, setContact] = useState('');
  const [email, setEmail] = useState('');
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    document.title = "Government Response Teams | GeoAI Rural";
    fetchTeams();
  }, [selectedDistrict, selectedStatus]);

  const fetchTeams = async () => {
    try {
      setLoading(true);
      const params = {};
      if (selectedDistrict) params.district = selectedDistrict;
      if (selectedStatus) params.status = selectedStatus;
      const res = await teamService.getAll(params);
      if (res.data?.success) {
        setTeams(res.data.teams || []);
      }
    } catch (err) {
      console.error("Failed to fetch teams:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTeam = async (e) => {
    e.preventDefault();
    if (!teamName.trim() || !department || !district) {
      toast(t('auth.teamValidationError', 'Please provide team name, department, and district.'), 'error');
      return;
    }

    try {
      setCreating(true);
      const res = await teamService.create({
        name: teamName.trim(),
        department,
        district,
        area: area.trim(),
        officer: officer.trim(),
        contact: contact.trim(),
        email: email.trim() || undefined,
        status: 'Active'
      });

      if (res.data?.success) {
        toast(t('auth.teamCreatedSuccess', 'New government team added successfully!'), 'success');
        setIsModalOpen(false);
        // Reset form
        setTeamName('');
        setDepartment('');
        setDistrict('');
        setArea('');
        setOfficer('');
        setContact('');
        setEmail('');
        fetchTeams();
      }
    } catch (err) {
      toast(t('auth.teamCreateError', 'Failed to create government team.'), 'error');
    } finally {
      setCreating(false);
    }
  };

  const filteredTeams = teams.filter(t => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return t.name.toLowerCase().includes(q) ||
           t.department.toLowerCase().includes(q) ||
           t.officer?.toLowerCase().includes(q) ||
           t.district.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-green-800 bg-green-100 px-2.5 py-0.5 rounded-full">
            {t('govTeams.tag', 'Field Force Administration')}
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">
            {t('govTeams.title', 'Government Teams')}
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            {t('govTeams.subtitle', 'Field response teams responsible for on-ground complaint inspection and resolution across Andhra Pradesh.')}
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 bg-green-800 hover:bg-green-900 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 self-start sm:self-auto shadow-xs"
        >
          <PlusCircle size={15} /> {t('govTeams.addTeamBtn', 'Add Government Team')}
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Search */}
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('govTeams.searchPlaceholder', 'Search teams by officer or name...')}
            className="w-full text-xs rounded-lg border border-gray-300 pl-8 pr-3 py-2 text-gray-800 focus:ring-2 focus:ring-green-500"
          />
          <Search size={14} className="absolute left-2.5 top-2.5 text-gray-400" />
        </div>

        {/* District Filter */}
        <div>
          <select
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="w-full text-xs rounded-lg border border-gray-300 px-3 py-2 bg-white text-gray-800 focus:ring-2 focus:ring-green-500"
          >
            <option value="">{t('govTeams.allDistricts', 'All Districts (26 AP Districts)')}</option>
            {apDistricts.map(d => (
              <option key={d.name} value={d.name}>{tDistrict ? tDistrict(d.name) : d.name}</option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full text-xs rounded-lg border border-gray-300 px-3 py-2 bg-white text-gray-800 focus:ring-2 focus:ring-green-500"
          >
            <option value="">{t('govTeams.allStatuses', 'All Statuses')}</option>
            <option value="Active">{t('govTeams.activeTeams', 'Active Teams')}</option>
            <option value="Inactive">{t('govTeams.inactiveTeams', 'Inactive Teams')}</option>
          </select>
        </div>
      </div>

      {/* Teams Grid */}
      {loading ? (
        <div className="py-16"><LoadingSpinner message={t('govTeams.loadingTeams', 'Loading government teams...')} /></div>
      ) : filteredTeams.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center text-xs text-gray-400 shadow-sm">
          {t('govTeams.noTeamsFound', 'No teams found matching the filters. Click "Add Government Team" to register a response team.')}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTeams.map((team) => (
            <GovernmentTeamCard key={team._id} team={team} />
          ))}
        </div>
      )}

      {/* Add Team Modal */}
      {isModalOpen && (
        <Modal
          isOpen={true}
          onClose={() => setIsModalOpen(false)}
          title={t('govTeams.modalTitle', 'Add New Government Response Team')}
          size="md"
        >
          <form onSubmit={handleCreateTeam} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {t('govTeams.teamNameLabel', 'Team Name')} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                placeholder={t('govTeams.teamNamePlaceholder', 'e.g. Water Resources Emergency Unit - Guntur')}
                className="w-full text-xs rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {t('govTeams.departmentLabel', 'Department')} <span className="text-red-500">*</span>
                </label>
                <select
                  required
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full text-xs rounded-lg border border-gray-300 px-3 py-2 bg-white text-gray-900 focus:ring-2 focus:ring-green-500"
                >
                  <option value="">{t('govTeams.selectDepartment', 'Select Department')}</option>
                  {DEPARTMENTS.map(dept => (
                    <option key={dept} value={dept}>{tDept ? tDept(dept) : dept}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {t('govTeams.districtLabel', 'District')} <span className="text-red-500">*</span>
                </label>
                <select
                  required
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full text-xs rounded-lg border border-gray-300 px-3 py-2 bg-white text-gray-900 focus:ring-2 focus:ring-green-500"
                >
                  <option value="">{t('govTeams.selectDistrict', 'Select District')}</option>
                  {apDistricts.map(d => (
                    <option key={d.name} value={d.name}>{tDistrict ? tDistrict(d.name) : d.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {t('govTeams.operationalAreaLabel', 'Assigned Operational Area / Mandals')}
              </label>
              <input
                type="text"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder={t('govTeams.operationalAreaPlaceholder', 'e.g. Guntur Urban, Mangalagiri, Tenali Mandals')}
                className="w-full text-xs rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {t('govTeams.officerLabel', 'Lead Responsible Officer')}
                </label>
                <input
                  type="text"
                  value={officer}
                  onChange={(e) => setOfficer(e.target.value)}
                  placeholder={t('govTeams.officerPlaceholder', 'e.g. Sri. K. Srinivasa Rao')}
                  className="w-full text-xs rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {t('govTeams.phoneLabel', 'Official Phone / Contact')}
                </label>
                <input
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder={t('govTeams.phonePlaceholder', 'e.g. +91-9440XXXXXX')}
                  className="w-full text-xs rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">{t('govTeams.emailLabel', 'Official Email')}</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('govTeams.emailPlaceholder', 'team.dept@ap.gov.in')}
                className="w-full text-xs rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div className="pt-3 border-t border-gray-100 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                {t('common.cancel', 'Cancel')}
              </button>
              <button
                type="submit"
                disabled={creating}
                className="px-5 py-2 text-xs font-semibold bg-green-800 hover:bg-green-900 text-white rounded-lg disabled:opacity-60"
              >
                {creating ? t('common.saving', 'Saving...') : t('govTeams.registerTeamBtn', 'Register Team')}
              </button>
            </div>
          </form>
        </Modal>
      )}

    </div>
  );
}
