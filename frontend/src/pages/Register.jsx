import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Building2, User, Lock, Mail, Phone, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import authService from '../services/authService';
import { useLanguage } from '../context/LanguageContext';

export default function Register() {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') === 'government' ? 'government' : 'citizen';
  
  const [activeTab, setActiveTab] = useState(initialRole); // 'government' | 'citizen'
  
  // Common fields
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Citizen specific
  const [citizenContact, setCitizenContact] = useState(''); // email or mobile

  // Government specific
  const [govEmail, setGovEmail] = useState('');
  const [govMobile, setGovMobile] = useState('');
  const [department, setDepartment] = useState('');
  const [organization, setOrganization] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { toast } = useToast();
  const { login } = useAuth();
  const { t, tDept } = useLanguage();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Register | GeoAI Rural Governance Platform";
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Full Name is required.');
      return;
    }

    if (password.length < 6) {
      setError(t('auth.passwordMinLength'));
      return;
    }

    if (password !== confirmPassword) {
      setError(t('auth.passwordsDoNotMatch'));
      return;
    }

    let payload = {
      name: name.trim(),
      password,
      confirmPassword,
      role: activeTab
    };

    if (activeTab === 'citizen') {
      if (!citizenContact.trim()) {
        setError('Please provide your email or mobile number.');
        return;
      }
      if (citizenContact.includes('@')) {
        payload.email = citizenContact.trim().toLowerCase();
      } else {
        payload.mobile = citizenContact.trim();
      }
    } else {
      if (!govEmail.trim()) {
        setError('Official Email is required.');
        return;
      }
      if (!department.trim()) {
        setError('Department / Organization is required.');
        return;
      }
      payload.email = govEmail.trim().toLowerCase();
      payload.mobile = govMobile.trim();
      payload.department = department.trim();
      payload.organization = organization.trim() || department.trim();
    }

    try {
      setLoading(true);
      const res = await authService.register(payload);
      if (res.data?.success && res.data?.token) {
        // Auto-login: store token + user, go directly to dashboard
        login(res.data.token, res.data.user);
        toast('Account created successfully! Welcome to GeoAI.', 'success');
        const destRole = res.data.user?.role;
        if (destRole === 'government') {
          navigate('/government/dashboard', { replace: true });
        } else {
          navigate('/citizen/dashboard', { replace: true });
        }
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed. Please check inputs.';
      setError(msg);
      toast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] bg-gradient-to-b from-green-50/40 to-white flex items-center justify-center px-4 py-12">
      <div className="max-w-lg w-full bg-white rounded-2xl border border-gray-100 shadow-md overflow-hidden">
        
        {/* Tab Selector */}
        <div className="grid grid-cols-2 border-b border-gray-100 bg-gray-50/50">
          <button
            type="button"
            onClick={() => { setActiveTab('citizen'); setError(''); }}
            className={`py-4 px-4 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 border-b-2 transition-all ${
              activeTab === 'citizen'
                ? 'border-green-700 text-green-900 bg-white'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            <User size={16} className={activeTab === 'citizen' ? 'text-green-700' : 'text-gray-400'} />
            {t('auth.citizenRegTab')}
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('government'); setError(''); }}
            className={`py-4 px-4 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 border-b-2 transition-all ${
              activeTab === 'government'
                ? 'border-green-700 text-green-900 bg-white'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            <Building2 size={16} className={activeTab === 'government' ? 'text-green-700' : 'text-gray-400'} />
            {t('auth.govRegTab', 'Government Registration')}
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900">
              {activeTab === 'government' ? t('auth.regOfficerTitle', 'Register as Government Official') : t('auth.createCitizenTitle', 'Create Citizen Account')}
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              {activeTab === 'government'
                ? t('auth.govRegDesc', 'Join Andhra Pradesh rural governance team to monitor grievances and field teams.')
                : t('auth.citizenRegDesc', 'Submit village problems, track progress, and discover state welfare schemes.')}
            </p>
          </div>

          {error && (
            <div className="mb-5 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
              <AlertCircle size={15} className="flex-shrink-0 mt-0.5 text-red-500" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {t('auth.fullName', 'Full Name')} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('auth.fullNamePlaceholder', 'e.g. Ramesh Kumar Naidu')}
                className="w-full text-xs sm:text-sm rounded-lg border border-gray-300 px-3.5 py-2.5 text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>

            {/* Citizen Contact */}
            {activeTab === 'citizen' && (
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {t('auth.emailOrMobile', 'Email or Mobile Number')} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={citizenContact}
                  onChange={(e) => setCitizenContact(e.target.value)}
                  placeholder={t('auth.contactPlaceholder', 'ramesh@example.com or 9848012345')}
                  className="w-full text-xs sm:text-sm rounded-lg border border-gray-300 px-3.5 py-2.5 text-gray-900 focus:ring-2 focus:ring-green-500"
                />
              </div>
            )}

            {/* Government Specific Fields */}
            {activeTab === 'government' && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      {t('auth.departmentWing', 'Department / Wing')} <span className="text-red-500">*</span>
                    </label>
                    <select
                      required
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full text-xs sm:text-sm rounded-lg border border-gray-300 px-3 py-2.5 text-gray-900 focus:ring-2 focus:ring-green-500 bg-white"
                    >
                      <option value="">{t('auth.selectDepartment', 'Select Department')}</option>
                      <option value="Water Resources Department">{tDept ? tDept('Water Resources Department') : 'Water Resources Department'}</option>
                      <option value="Roads & Buildings (R&B)">{tDept ? tDept('Roads & Buildings (R&B)') : 'Roads & Buildings (R&B)'}</option>
                      <option value="APSPDCL / Electricity">{tDept ? tDept('APSPDCL / Electricity') : 'APSPDCL / Electricity'}</option>
                      <option value="APSSWMS / Sanitation & Panchayat Raj">{tDept ? tDept('APSSWMS / Sanitation & Panchayat Raj') : 'Sanitation & Panchayat Raj'}</option>
                      <option value="Health & Family Welfare">{tDept ? tDept('Health & Family Welfare') : 'Health & Family Welfare'}</option>
                      <option value="School Education">{tDept ? tDept('School Education') : 'School Education'}</option>
                      <option value="Revenue & District Administration">{tDept ? tDept('Revenue & District Administration') : 'Revenue & District Administration'}</option>
                      <option value="Rural Development">{tDept ? tDept('Rural Development') : 'Rural Development'}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      {t('auth.organizationDivision', 'Organization / Division')}
                    </label>
                    <input
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder={t('auth.orgDivisionPlaceholder', 'e.g. Krishna District Division')}
                      className="w-full text-xs sm:text-sm rounded-lg border border-gray-300 px-3 py-2.5 text-gray-900 focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      {t('auth.officialEmail', 'Official Email')} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={govEmail}
                      onChange={(e) => setGovEmail(e.target.value)}
                      placeholder={t('auth.officialEmailPlaceholder', 'officer@ap.gov.in')}
                      className="w-full text-xs sm:text-sm rounded-lg border border-gray-300 px-3.5 py-2.5 text-gray-900 focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      {t('auth.mobileNumber', 'Mobile Number')}
                    </label>
                    <input
                      type="tel"
                      value={govMobile}
                      onChange={(e) => setGovMobile(e.target.value)}
                      placeholder="9440XXXXXX"
                      className="w-full text-xs sm:text-sm rounded-lg border border-gray-300 px-3.5 py-2.5 text-gray-900 focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </div>
              </>
            )}

            {/* Passwords */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {t('auth.password', 'Password')} <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t('auth.passwordPlaceholder', 'At least 6 characters')}
                  className="w-full text-xs sm:text-sm rounded-lg border border-gray-300 px-3.5 py-2.5 text-gray-900 focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {t('auth.confirmPassword', 'Confirm Password')} <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder={t('auth.confirmPasswordPlaceholder', 'Repeat password')}
                  className="w-full text-xs sm:text-sm rounded-lg border border-gray-300 px-3.5 py-2.5 text-gray-900 focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-2.5 px-4 rounded-lg bg-green-800 hover:bg-green-900 text-white font-semibold text-xs sm:text-sm shadow-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? t('auth.creatingAccount', 'Creating Account...') : t('auth.completeRegistration', 'Complete Registration')} <ArrowRight size={15} />
            </button>
          </form>

          {/* Bottom link */}
          <div className="mt-6 pt-4 border-t border-gray-100 text-center text-xs text-gray-600">
            {t('auth.alreadyHaveAccount', 'Already have an account?')}{' '}
            <Link to={`/login?role=${activeTab}`} className="font-semibold text-green-800 hover:underline">
              {t('auth.signInHere', 'Sign In here')}
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
