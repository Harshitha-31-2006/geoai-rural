import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Building2, User, Lock, Mail, Phone, AlertCircle, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import authService from '../services/authService';
import { useLanguage } from '../context/LanguageContext';

export default function Login() {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') === 'government' ? 'government' : 'citizen';
  
  const [activeTab, setActiveTab] = useState(initialRole); // 'government' | 'citizen'
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Forgot password modal
  const [forgotModal, setForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotMsg, setForgotMsg] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);

  const { login, isAuthenticated, role } = useAuth();
  const { toast } = useToast();
  const { t } = useLanguage();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Login | GeoAI Rural Governance Platform";
    if (isAuthenticated) {
      if (role === 'government') navigate('/government/dashboard', { replace: true });
      else navigate('/citizen/dashboard', { replace: true });
    }
  }, [isAuthenticated, role, navigate]);

  // Proper RFC 5322 compatible email-format validation
  const isValidEmail = (email) => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email.trim());
  };

  const handleIdentifierChange = (e) => {
    const val = e.target.value;
    setIdentifier(val);
    if (emailError && isValidEmail(val)) {
      setEmailError('');
    }
  };

  const handleIdentifierBlur = () => {
    const trimmed = identifier.trim();
    if (trimmed && !isValidEmail(trimmed)) {
      setEmailError(t('auth.invalidEmail', 'Please enter a valid email address.'));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const trimmedIdentifier = identifier.trim();

    if (!trimmedIdentifier) {
      setEmailError(t('auth.invalidEmail', 'Please enter a valid email address.'));
      return;
    }

    if (!isValidEmail(trimmedIdentifier)) {
      setEmailError(t('auth.invalidEmail', 'Please enter a valid email address.'));
      return;
    }

    setEmailError('');

    if (!password) {
      setError(t('auth.fillAllFields', 'Please fill in all fields.'));
      return;
    }

    try {
      setLoading(true);
      const res = await authService.login({
        identifier: trimmedIdentifier,
        password,
        role: activeTab
      });

      if (res.data?.success && res.data?.token) {
        toast('Logged in successfully!', 'success');
        login(res.data.token, res.data.user);
        if (res.data.user.role === 'government') {
          navigate('/government/dashboard', { replace: true });
        } else {
          navigate('/citizen/dashboard', { replace: true });
        }
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed. Please check your credentials.';
      setError(msg);
      toast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    if (!forgotEmail) return;
    try {
      setForgotLoading(true);
      const res = await authService.forgotPassword(forgotEmail);
      setForgotMsg(res.data?.message || 'Password reset instructions sent if email exists.');
    } catch (err) {
      setForgotMsg('Password reset instructions sent if email exists.');
    } finally {
      setForgotLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] bg-gradient-to-b from-green-50/40 to-white flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-2xl border border-gray-100 shadow-md overflow-hidden">
        
        {/* Role Tab Selector */}
        <div className="grid grid-cols-2 border-b border-gray-100 bg-gray-50/50">
          <button
            type="button"
            onClick={() => { setActiveTab('citizen'); setError(''); setEmailError(''); }}
            className={`py-4 px-4 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 border-b-2 transition-all ${
              activeTab === 'citizen'
                ? 'border-green-700 text-green-900 bg-white'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            <User size={16} className={activeTab === 'citizen' ? 'text-green-700' : 'text-gray-400'} />
            {t('auth.citizenTab')}
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('government'); setError(''); setEmailError(''); }}
            className={`py-4 px-4 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 border-b-2 transition-all ${
              activeTab === 'government'
                ? 'border-green-700 text-green-900 bg-white'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            <Building2 size={16} className={activeTab === 'government' ? 'text-green-700' : 'text-gray-400'} />
            {t('auth.governmentTab')}
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900">
              {activeTab === 'government' ? t('auth.officerSignInTitle') : t('auth.citizenSignInTitle')}
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              {activeTab === 'government'
                ? t('auth.officerSignInDesc')
                : t('auth.citizenSignInDesc')}
            </p>
          </div>

          {error && (
            <div className="mb-5 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
              <AlertCircle size={15} className="flex-shrink-0 mt-0.5 text-red-500" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {activeTab === 'government' ? t('auth.officialEmailOrUser') : t('auth.emailOrMobile')}
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={identifier}
                  onChange={handleIdentifierChange}
                  onBlur={handleIdentifierBlur}
                  placeholder={activeTab === 'government' ? 'officer@ap.gov.in' : 'student@gmail.com'}
                  className={`w-full text-xs sm:text-sm rounded-lg border ${
                    emailError
                      ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
                      : 'border-gray-300 focus:ring-green-500 focus:border-green-500'
                  } px-3.5 py-2.5 pl-10 text-gray-900 focus:ring-2`}
                />
                <Mail size={16} className={`absolute left-3.5 top-3 ${emailError ? 'text-red-400' : 'text-gray-400'}`} />
              </div>
              {emailError && (
                <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1 font-medium">
                  <AlertCircle size={13} className="flex-shrink-0" />
                  <span>{emailError}</span>
                </p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold text-gray-700">{t('auth.password')}</label>
                <button
                  type="button"
                  onClick={() => { setForgotModal(true); setForgotMsg(''); }}
                  className="text-[11px] font-medium text-green-700 hover:underline"
                >
                  {t('auth.forgotPassword')}
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full text-xs sm:text-sm rounded-lg border border-gray-300 px-3.5 py-2.5 pl-10 pr-10 text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
                <Lock size={16} className="absolute left-3.5 top-3 text-gray-400" />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  title={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-lg bg-green-800 hover:bg-green-900 text-white font-semibold text-xs sm:text-sm shadow-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? t('auth.authenticating') : t('auth.signInBtn')} <ArrowRight size={15} />
            </button>
          </form>

          {/* Bottom links */}
          <div className="mt-6 pt-4 border-t border-gray-100 text-center text-xs text-gray-600">
            {activeTab === 'citizen' ? (
              <p>
                {t('auth.dontHaveAccount')}{' '}
                <Link to="/register?role=citizen" className="font-semibold text-green-800 hover:underline">
                  {t('auth.registerHere')}
                </Link>
              </p>
            ) : (
              <p>
                {t('auth.newOfficial')}{' '}
                <Link to="/register?role=government" className="font-semibold text-green-800 hover:underline">
                  {t('auth.registerOfficialId')}
                </Link>
              </p>
            )}
          </div>

        </div>
      </div>

      {/* Forgot Password Modal */}
      {forgotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
          <div className="bg-white rounded-xl shadow-xl max-w-sm w-full p-6 space-y-4">
            <h3 className="text-base font-bold text-gray-900">{t('auth.resetPasswordTitle')}</h3>
            <p className="text-xs text-gray-500">
              {t('auth.resetPasswordDesc')}
            </p>
            {forgotMsg ? (
              <div className="p-3 bg-green-50 text-green-800 text-xs rounded-lg border border-green-200">
                {forgotMsg}
              </div>
            ) : (
              <form onSubmit={handleForgotPassword} className="space-y-3">
                <input
                  type="email"
                  required
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder={t('auth.enterRegisteredEmail', 'Enter your registered email')}
                  className="w-full text-xs rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:ring-2 focus:ring-green-500"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setForgotModal(false)}
                    className="px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-100 rounded-lg"
                  >
                    {t('common.cancel')}
                  </button>
                  <button
                    type="submit"
                    disabled={forgotLoading}
                    className="px-4 py-1.5 text-xs bg-green-800 text-white rounded-lg font-semibold hover:bg-green-900"
                  >
                    {forgotLoading ? t('common.loading') : t('auth.sendResetLink')}
                  </button>
                </div>
              </form>
            )}
            {forgotMsg && (
              <div className="text-right">
                <button
                  type="button"
                  onClick={() => setForgotModal(false)}
                  className="px-4 py-1.5 text-xs bg-green-800 text-white rounded-lg font-semibold"
                >
                  {t('auth.done')}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
