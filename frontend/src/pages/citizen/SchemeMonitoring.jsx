import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  MapPin, 
  Search, 
  ShieldCheck, 
  CheckCircle2, 
  HelpCircle, 
  XCircle, 
  Filter, 
  Sparkles, 
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  ExternalLink,
  FileCheck2,
  ListOrdered,
  AlertTriangle,
  Lightbulb,
  PhoneCall,
  Gift,
  Check,
  Calendar,
  Layers,
  ChevronRight,
  Info
} from 'lucide-react';
import SchemeCard from '../../components/SchemeCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import schemeService from '../../services/schemeService';
import { apDistricts } from '../../data/apDistricts';
import { useToast } from '../../components/Toast';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedScheme, DOCUMENT_TRANSLATIONS, SCHEME_CATEGORY_TRANSLATIONS, getLocalizedDocumentName } from '../../data/schemeTranslations';

const CANONICAL_CATEGORIES = [
  'All',
  'Agriculture',
  'Education',
  'Health',
  'Housing',
  'Employment and Unemployment Assistance',
  'Social Welfare',
  'Women Empowerment',
  'Financial Assistance',
  'Rural Development',
  'Pension',
  'Skill Development',
  'Transport and Travel Assistance'
];

const OCCUPATIONS = [
  'Farmer',
  'Agricultural Labourer',
  'Rural Artisan',
  'Self-Employed / Small Business',
  'Daily Wage Worker',
  'Student',
  'Homemaker',
  'Private Employee',
  'Unemployed',
  'Other'
];

export default function SchemeMonitoring() {
  const { toast } = useToast();
  const { t, language, tOcc } = useLanguage();

  // Primary list & filter states
  const [schemes, setSchemes] = useState([]);
  const [summary, setSummary] = useState({
    total: 0,
    centralCount: 0,
    stateCount: 0,
    categoryCounts: {}
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSchemeType, setSelectedSchemeType] = useState('All'); // 'All' | 'Central' | 'State'

  // Selected scheme for detailed panel
  const [activeScheme, setActiveScheme] = useState(null);

  // Eligibility Checker state inside Scheme Detail
  const [checkerAge, setCheckerAge] = useState('');
  const [checkerState, setCheckerState] = useState('Andhra Pradesh');
  const [checkerDistrict, setCheckerDistrict] = useState('');
  const [checkerOccupation, setCheckerOccupation] = useState('');
  const [checkerIncome, setCheckerIncome] = useState('');
  const [checkerGender, setCheckerGender] = useState('any');
  const [checkerStudentStatus, setCheckerStudentStatus] = useState('any');
  const [checkerEmploymentStatus, setCheckerEmploymentStatus] = useState('any');
  const [checkerCategory, setCheckerCategory] = useState('');

  const [evaluating, setEvaluating] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState(null);

  // User interactive documents checklist
  const [checkedDocuments, setCheckedDocuments] = useState({});

  useEffect(() => {
    document.title = "Scheme Eligibility | GeoAI Rural Governance";
    fetchSchemes();
  }, [selectedCategory, selectedSchemeType]);

  const fetchSchemes = async () => {
    try {
      setLoading(true);
      setError(null);

      const params = {};
      if (selectedCategory !== 'All') params.category = selectedCategory;
      if (selectedSchemeType !== 'All') params.schemeType = selectedSchemeType;
      if (searchQuery.trim()) params.search = searchQuery.trim();

      const res = await schemeService.getAll(params);
      if (res.data?.success) {
        setSchemes(res.data.schemes || []);
        if (res.data.summary) {
          setSummary(res.data.summary);
        }
      } else {
        setError(res.data?.message || 'Failed to load schemes from server.');
      }
    } catch (err) {
      console.error("Failed to load schemes:", err);
      const msg = err.response?.data?.message || 'Unable to connect to the scheme service. Please ensure the backend server is running.';
      setError(msg);
      toast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchSchemes();
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedSchemeType('All');
  };

  const openSchemeDetails = (scheme) => {
    setActiveScheme(scheme);
    setEvaluationResult(null);
    setCheckedDocuments({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeSchemeDetails = () => {
    setActiveScheme(null);
    setEvaluationResult(null);
    setCheckedDocuments({});
  };

  const toggleDocumentCheck = (docName) => {
    setCheckedDocuments(prev => ({
      ...prev,
      [docName]: !prev[docName]
    }));
  };

  const handleRunEligibilityCheck = async (e) => {
    e.preventDefault();
    if (!activeScheme) return;

    try {
      setEvaluating(true);
      const res = await schemeService.checkEligibility({
        schemeId: activeScheme._id,
        age: checkerAge,
        state: checkerState,
        district: checkerDistrict,
        occupation: checkerOccupation,
        income: checkerIncome,
        gender: checkerGender,
        studentStatus: checkerStudentStatus,
        employmentStatus: checkerEmploymentStatus,
        beneficiaryCategory: checkerCategory,
        language,
      });

      if (res.data?.success && res.data?.evaluation) {
        setEvaluationResult(res.data.evaluation);
        toast(
          language === 'te' ? `అర్హత అంచనా వేయబడింది: ${res.data.evaluation.status}` :
          language === 'hi' ? `पात्रता मूल्यांकन: ${res.data.evaluation.status}` :
          `Eligibility evaluated: ${res.data.evaluation.status}`,
          'info'
        );
      }
    } catch (err) {
      console.error("Eligibility check error:", err);
      toast(
        language === 'te' ? 'అర్హత అంచనా విఫలమైంది. దయచేసి మళ్లీ ప్రయత్నించండి.' :
        language === 'hi' ? 'पात्रता मूल्यांकन विफल रहा। कृपया पुन: प्रयास करें।' :
        'Eligibility evaluation failed. Please try again.',
        'error'
      );
    } finally {
      setEvaluating(false);
    }
  };

  const resetChecker = () => {
    setCheckerAge('');
    setCheckerState('Andhra Pradesh');
    setCheckerDistrict('');
    setCheckerOccupation('');
    setCheckerIncome('');
    setCheckerGender('any');
    setCheckerStudentStatus('any');
    setCheckerEmploymentStatus('any');
    setCheckerCategory('');
    setEvaluationResult(null);
  };

  // Filter schemes in-memory for instant search as user types
  const displaySchemes = schemes.filter(s => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.trim().toLowerCase();
    const name = (typeof s.name === 'string' ? s.name : s.name?.en || '').toLowerCase();
    const desc = (typeof s.description === 'string' ? s.description : s.description?.en || '').toLowerCase();
    const benefits = (typeof s.benefits === 'string' ? s.benefits : s.benefits?.en || '').toLowerCase();
    const category = (s.category || '').toLowerCase();
    return name.includes(q) || desc.includes(q) || benefits.includes(q) || category.includes(q);
  });

  const hasActiveFilters = searchQuery.trim() !== '' || selectedCategory !== 'All' || selectedSchemeType !== 'All';

  // -------------------------------------------------------------------------
  // VIEW: SCHEME DETAILS (SECTIONS 4.A - 4.E)
  // -------------------------------------------------------------------------
  if (activeScheme) {
    const localized = getLocalizedScheme(activeScheme, language);
    const isCentral = activeScheme.schemeType === 'Central';
    const rawDocs = activeScheme.documentsList?.length > 0 
      ? activeScheme.documentsList 
      : (Array.isArray(activeScheme.documents) ? activeScheme.documents.map(d => ({ name: d, isOptional: false })) : []);
    const docs = rawDocs.map(doc => ({
      ...doc,
      displayName: getLocalizedDocumentName(doc.name, language),
    }));

    const checkedCount = Object.values(checkedDocuments).filter(Boolean).length;
    const totalDocs = docs.length;

    const tJurisdiction = isCentral 
      ? (language === 'te' ? 'కేంద్ర ప్రభుత్వ పథకం' : language === 'hi' ? 'केंद्र सरकार की योजना' : 'Central Government Scheme')
      : (language === 'te' ? 'ఆంధ్రప్రదేశ్ రాష్ట్ర పథకం' : language === 'hi' ? 'आंध्र प्रदेश राज्य योजना' : 'Andhra Pradesh State Scheme');

    const nextStepsList = localized.displayNextSteps?.length >= 3 ? localized.displayNextSteps : [
      language === 'te' ? 'పై చెక్‌లిస్ట్‌లో పేర్కొన్న తప్పనిసరి పత్రాలను సేకరించండి.' : language === 'hi' ? 'ऊपर चेकलिस्ट में चिह्नित अनिवार्य दस्तावेज एकत्र करें।' : 'Collect the mandatory documents marked in the checklist above.',
      language === 'te' ? 'అధికారిక పోర్టల్ ద్వారా లేదా గ్రామ/వార్డు సచివాలయంలో దరఖాస్తు చేయండి.' : language === 'hi' ? 'आधिकारिक पोर्टल या अपने स्थानीय ग्राम/वार्ड सचिवालय में आवेदन करें।' : 'Apply via the official portal link or visit your local Village/Ward Secretariat.',
      language === 'te' ? 'ధృవీకరణ మరియు నగదు బదిలీని ట్రాక్ చేయడానికి మీ దరఖాస్తు రసీదు నంబర్‌ను భద్రపరుచుకోండి.' : language === 'hi' ? 'सत्यापन और डीबीटी क्रेडिट ट्रैक करने के लिए अपना आवेदन संदर्भ नंबर सुरक्षित रखें।' : 'Save your registration reference number to track verification and DBT credit.'
    ];

    return (
      <div className="max-w-6xl mx-auto space-y-8 animate-fadeIn pb-16">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={closeSchemeDetails}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-xl shadow-sm transition-all"
          >
            <ArrowLeft size={16} />
            <span>{language === 'te' ? 'పథకాల జాబితాకు తిరిగి వెళ్లండి' : language === 'hi' ? 'योजनाओं की सूची पर वापस जाएं' : 'Back to Schemes List'}</span>
          </button>

          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border ${
              isCentral 
                ? 'bg-blue-50 text-blue-800 border-blue-200' 
                : 'bg-emerald-50 text-emerald-800 border-emerald-200'
            }`}>
              {isCentral ? <Building2 size={13} /> : <MapPin size={13} />}
              {tJurisdiction}
            </span>
            <span className="text-xs font-medium px-3 py-1 bg-gray-100 text-gray-700 rounded-full border border-gray-200">
              {localized.displayCategory || activeScheme.category}
            </span>
          </div>
        </div>

        {/* SECTION 4.A: SCHEME OVERVIEW */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 text-xs text-green-700 font-semibold bg-green-50 px-2.5 py-0.5 rounded-full">
                  <ShieldCheck size={13} /> {language === 'te' ? 'ధృవీకరించబడిన ప్రభుత్వ పథకం' : language === 'hi' ? 'सत्यापित सरकारी योजना' : 'Verified Government Scheme'}
                </span>
                <span className="text-xs text-gray-400 flex items-center gap-1">
                  <Calendar size={12} /> {language === 'te' ? `చివరిసారి ధృవీకరించబడింది: ${activeScheme.lastVerified || 'అక్టోబర్ 2026'}` : language === 'hi' ? `अंतिम सत्यापन: ${activeScheme.lastVerified || 'अक्टूबर 2026'}` : `Last Verified: ${activeScheme.lastVerified || 'October 2026'}`}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight leading-snug">
                {localized.displayName || activeScheme.name}
              </h1>
              <p className="text-sm text-gray-600 leading-relaxed max-w-4xl">
                {localized.displayDescription || activeScheme.description}
              </p>
            </div>

            {activeScheme.officialSource && (
              <a
                href={activeScheme.officialSource}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-green-800 hover:bg-green-900 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-sm transition-colors whitespace-nowrap self-start"
              >
                <span>{language === 'te' ? 'అధికారిక పోర్టల్ చూడండి' : language === 'hi' ? 'आधिकारिक पोर्टल पर जाएं' : 'Visit Official Portal'}</span>
                <ExternalLink size={14} />
              </a>
            )}
          </div>

          {/* Key Financial / Subsidy Benefit Box */}
          {(localized.displayBenefits || activeScheme.benefits) && (
            <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-5 border border-emerald-100">
              <div className="flex items-start gap-3">
                <Gift size={20} className="text-emerald-700 mt-0.5 flex-shrink-0" />
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-emerald-900 uppercase tracking-wider">
                    {language === 'te' ? 'ఆర్థిక సహాయం & సంక్షేమ ప్రయోజనాలు' : language === 'hi' ? 'वित्तीय सहायता और कल्याणकारी लाभ' : 'Financial Assistance & Welfare Benefits'}
                  </h4>
                  <p className="text-sm text-emerald-950 font-medium leading-relaxed">
                    {localized.displayBenefits || activeScheme.benefits}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* SECTION 4.B: INTERACTIVE SCHEME ELIGIBILITY CHECKER */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="border-b border-gray-100 pb-4">
            <div className="flex items-center gap-2 text-green-800 mb-1">
              <Sparkles size={18} />
              <h2 className="text-lg font-bold text-gray-900">
                {language === 'te' ? 'ఈ పథకానికి మీ అర్హతను తనిఖీ చేసుకోండి' : language === 'hi' ? 'इस योजना के लिए अपनी पात्रता जांचें' : 'Check Your Eligibility for this Scheme'}
              </h2>
            </div>
            <p className="text-xs text-gray-500">
              {language === 'te' ? 'అధికారిక నిబంధనల ప్రకారం మీ అర్హతను అంచనా వేయడానికి మీ వివరాలను నమోదు చేయండి. ఆధార్ లేదా సున్నితమైన సమాచారం సేకరించబడదు.' : language === 'hi' ? 'आधिकारिक योजना मानदंडों के विरुद्ध अपनी पात्रता का मूल्यांकन करने के लिए बुनियादी विवरण दर्ज करें। कोई संवेदनशील डेटा या आधार एकत्र नहीं किया जाता है।' : 'Provide your basic profile below to evaluate your eligibility against official scheme criteria. No sensitive data or Aadhaar is collected.'}
            </p>
          </div>

          <form onSubmit={handleRunEligibilityCheck} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Age */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {language === 'te' ? 'వయస్సు (సంవత్సరాలు)' : language === 'hi' ? 'आयु (वर्ष)' : 'Age (Years)'} <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  min="1"
                  max="120"
                  required
                  value={checkerAge}
                  onChange={(e) => setCheckerAge(e.target.value)}
                  placeholder={language === 'te' ? 'ఉదా: 35' : language === 'hi' ? 'उदा. 35' : 'e.g. 35'}
                  className="w-full text-xs sm:text-sm rounded-xl border border-gray-300 px-3 py-2 text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>

              {/* State */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {language === 'te' ? 'నివాస రాష్ట్రం' : language === 'hi' ? 'निवास का राज्य' : 'State of Residence'} <span className="text-red-500">*</span>
                </label>
                <select
                  value={checkerState}
                  onChange={(e) => setCheckerState(e.target.value)}
                  className="w-full text-xs sm:text-sm rounded-xl border border-gray-300 px-3 py-2 text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-green-500"
                >
                  <option value="Andhra Pradesh">{language === 'te' ? 'ఆంధ్రప్రదేశ్' : language === 'hi' ? 'आंध्र प्रदेश' : 'Andhra Pradesh'}</option>
                  <option value="Other">{language === 'te' ? 'ఇతర రాష్ట్రం' : language === 'hi' ? 'अन्य राज्य' : 'Other State'}</option>
                </select>
              </div>

              {/* District */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {language === 'te' ? 'జిల్లా (ఆంధ్రప్రదేశ్)' : language === 'hi' ? 'जिला (आंध्र प्रदेश)' : 'District (Andhra Pradesh)'}
                </label>
                <select
                  value={checkerDistrict}
                  onChange={(e) => setCheckerDistrict(e.target.value)}
                  className="w-full text-xs sm:text-sm rounded-xl border border-gray-300 px-3 py-2 text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-green-500"
                >
                  <option value="">{language === 'te' ? 'అన్ని జిల్లాలు / ఏదైనా జిల్లా' : language === 'hi' ? 'सभी / कोई भी जिला' : 'All / Any District'}</option>
                  {apDistricts.map(d => (
                    <option key={d.name} value={d.name}>{d.name}</option>
                  ))}
                </select>
              </div>

              {/* Occupation */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {language === 'te' ? 'వృత్తి / ప్రాథమిక జీవనోపాధి' : language === 'hi' ? 'व्यवसाय / प्राथमिक आजीविका' : 'Occupation / Primary Livelihood'} <span className="text-red-500">*</span>
                </label>
                <select
                  required
                  value={checkerOccupation}
                  onChange={(e) => setCheckerOccupation(e.target.value)}
                  className="w-full text-xs sm:text-sm rounded-xl border border-gray-300 px-3 py-2 text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-green-500"
                >
                  <option value="">{language === 'te' ? 'వృత్తిని ఎంచుకోండి' : language === 'hi' ? 'व्यवसाय चुनें' : 'Select Occupation'}</option>
                  {OCCUPATIONS.map(occ => (
                    <option key={occ} value={occ}>{tOcc(occ)}</option>
                  ))}
                </select>
              </div>

              {/* Annual Household Income */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {language === 'te' ? 'వార్షిక కుటుంబ ఆదాయం (₹)' : language === 'hi' ? 'वार्षिक पारिवारिक आय (₹)' : 'Annual Household Income (₹)'}
                </label>
                <input
                  type="number"
                  min="0"
                  step="1000"
                  value={checkerIncome}
                  onChange={(e) => setCheckerIncome(e.target.value)}
                  placeholder={language === 'te' ? 'ఉదా: 120000' : language === 'hi' ? 'उदा. 120000' : 'e.g. 120000'}
                  className="w-full text-xs sm:text-sm rounded-xl border border-gray-300 px-3 py-2 text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>

              {/* Gender */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {language === 'te' ? 'లింగం' : language === 'hi' ? 'लिंग' : 'Gender'}
                </label>
                <select
                  value={checkerGender}
                  onChange={(e) => setCheckerGender(e.target.value)}
                  className="w-full text-xs sm:text-sm rounded-xl border border-gray-300 px-3 py-2 text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-green-500"
                >
                  <option value="any">{language === 'te' ? 'ఏదైనా / చెప్పడానికి ఇష్టపడను' : language === 'hi' ? 'कोई भी / बताना नहीं चाहते' : 'Any / Rather Not Say'}</option>
                  <option value="male">{language === 'te' ? 'పురుషుడు' : language === 'hi' ? 'पुरुष' : 'Male'}</option>
                  <option value="female">{language === 'te' ? 'మహిళ' : language === 'hi' ? 'महिला' : 'Female'}</option>
                </select>
              </div>

              {/* Student Status */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {language === 'te' ? 'విద్యార్థి హోదా' : language === 'hi' ? 'छात्र की स्थिति' : 'Student Status'}
                </label>
                <select
                  value={checkerStudentStatus}
                  onChange={(e) => setCheckerStudentStatus(e.target.value)}
                  className="w-full text-xs sm:text-sm rounded-xl border border-gray-300 px-3 py-2 text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-green-500"
                >
                  <option value="any">{language === 'te' ? 'వర్తించదు / ఏదైనా' : language === 'hi' ? 'लागू नहीं / कोई भी' : 'Not Applicable / Any'}</option>
                  <option value="student">{language === 'te' ? 'ప్రస్తుతం విద్యార్థి' : language === 'hi' ? 'वर्तमान में छात्र' : 'Currently a Student'}</option>
                  <option value="non-student">{language === 'te' ? 'విద్యార్థి కాదు' : language === 'hi' ? 'गैर-छात्र' : 'Non-Student'}</option>
                </select>
              </div>

              {/* Employment Status */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {language === 'te' ? 'ఉపాధి స్థితి' : language === 'hi' ? 'रोजगार की स्थिति' : 'Employment Status'}
                </label>
                <select
                  value={checkerEmploymentStatus}
                  onChange={(e) => setCheckerEmploymentStatus(e.target.value)}
                  className="w-full text-xs sm:text-sm rounded-xl border border-gray-300 px-3 py-2 text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-green-500"
                >
                  <option value="any">{language === 'te' ? 'ఏదైనా స్థితి' : language === 'hi' ? 'कोई भी स्थिति' : 'Any Status'}</option>
                  <option value="employed">{language === 'te' ? 'ఉద్యోగి (జీతం / వేతనం)' : language === 'hi' ? 'नियोजित (वेतनभोगी / मजदूरी)' : 'Employed (Salaried / Wage)'}</option>
                  <option value="unemployed">{language === 'te' ? 'నిరుద్యోగి / ఉద్యోగార్థి' : language === 'hi' ? 'बेरोजगार / नौकरी चाहने वाले' : 'Unemployed / Jobseeker'}</option>
                  <option value="self-employed">{language === 'te' ? 'స్వయం ఉపాధి / వ్యాపారవేత్త' : language === 'hi' ? 'स्व-नियोजित / उद्यमी' : 'Self-Employed / Entrepreneur'}</option>
                </select>
              </div>

              {/* Beneficiary Specific Category */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {language === 'te' ? 'లబ్ధిదారు నిర్దిష్ట విభాగం (ఐచ్ఛికం)' : language === 'hi' ? 'विशिष्ट लाभार्थी श्रेणी (वैकल्पिक)' : 'Beneficiary Specific Role (Optional)'}
                </label>
                <input
                  type="text"
                  value={checkerCategory}
                  onChange={(e) => setCheckerCategory(e.target.value)}
                  placeholder={language === 'te' ? 'ఉదా: చిన్న రైతు, వితంతువు, చేతివృత్తుల వారు, వికలాంగుడు' : language === 'hi' ? 'उदा. छोटे किसान, विधवा, कारीगर, दिव्यांग' : 'e.g. Small Farmer, Widow, Artisan, PwD'}
                  className="w-full text-xs sm:text-sm rounded-xl border border-gray-300 px-3 py-2 text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={resetChecker}
                className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-xl transition-colors"
              >
                {language === 'te' ? 'రీసెట్ చేయండి' : language === 'hi' ? 'रीसेट करें' : 'Reset Checker'}
              </button>
              <button
                type="submit"
                disabled={evaluating}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-800 hover:bg-green-900 disabled:opacity-60 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-sm transition-all"
              >
                {evaluating ? (
                  <>
                    <LoadingSpinner small />
                    <span>{language === 'te' ? 'నిబంధనలను పరిశీలిస్తోంది...' : language === 'hi' ? 'नियमों का मूल्यांकन जारी...' : 'Evaluating Rules...'}</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={14} />
                    <span>{language === 'te' ? 'నా అర్హతను తనిఖీ చేయండి' : language === 'hi' ? 'मेरी पात्रता जांचें' : 'Check My Eligibility'}</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* DYNAMIC ELIGIBILITY RESULT PANEL */}
          {evaluationResult && (
            <div className="mt-6 pt-6 border-t border-gray-100 animate-fadeIn space-y-4">
              <div className={`p-5 rounded-2xl border ${
                evaluationResult.status === 'Likely Eligible'
                  ? 'bg-emerald-50/80 border-emerald-200'
                  : evaluationResult.status === 'Likely Not Eligible'
                  ? 'bg-rose-50/80 border-rose-200'
                  : 'bg-amber-50/80 border-amber-200'
              }`}>
                <div className="flex items-start gap-3.5">
                  {evaluationResult.status === 'Likely Eligible' && (
                    <CheckCircle2 size={24} className="text-emerald-700 mt-0.5 flex-shrink-0" />
                  )}
                  {evaluationResult.status === 'Likely Not Eligible' && (
                    <XCircle size={24} className="text-rose-700 mt-0.5 flex-shrink-0" />
                  )}
                  {evaluationResult.status === 'More Information Required' && (
                    <AlertTriangle size={24} className="text-amber-700 mt-0.5 flex-shrink-0" />
                  )}

                  <div className="space-y-3 flex-1">
                    <div>
                      <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                        evaluationResult.status === 'Likely Eligible'
                          ? 'bg-emerald-100 text-emerald-900'
                          : evaluationResult.status === 'Likely Not Eligible'
                          ? 'bg-rose-100 text-rose-900'
                          : 'bg-amber-100 text-amber-900'
                      }`}>
                        {language === 'te' ? 'అర్హత ఫలితం' : language === 'hi' ? 'मूल्यांकन परिणाम' : 'Assessment Result'}
                      </span>
                      <h3 className="text-lg font-extrabold text-gray-900 mt-1">
                        {evaluationResult.status === 'Likely Eligible' 
                          ? (language === 'te' ? 'అర్హత ఉండే అవకాశం ఉంది (Likely Eligible)' : language === 'hi' ? 'पात्र होने की संभावना है (Likely Eligible)' : 'Likely Eligible')
                          : evaluationResult.status === 'Likely Not Eligible'
                          ? (language === 'te' ? 'అర్హత ఉండే అవకాశం తక్కువ (Likely Not Eligible)' : language === 'hi' ? 'पात्र न होने की संभावना है (Likely Not Eligible)' : 'Likely Not Eligible')
                          : (language === 'te' ? 'మరింత సమాచారం అవసరం (More Information Required)' : language === 'hi' ? 'अधिक जानकारी की आवश्यकता है (More Information Required)' : 'More Information Required')}
                      </h3>
                    </div>

                    {/* Passed Checks */}
                    {evaluationResult.passedChecks?.length > 0 && (
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-gray-800">
                          {language === 'te' ? 'సరిపోలిన ప్రమాణాలు:' : language === 'hi' ? 'पूरे किए गए मानदंड:' : 'Criteria Met:'}
                        </p>
                        <ul className="space-y-1">
                          {evaluationResult.passedChecks.map((check, i) => (
                            <li key={i} className="text-xs text-emerald-900 flex items-start gap-2">
                              <span className="text-emerald-600 font-bold">✓</span> {check}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Failed Checks */}
                    {evaluationResult.failedChecks?.length > 0 && (
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-gray-800">
                          {language === 'te' ? 'సరిపోలని ప్రమాణాలు:' : language === 'hi' ? 'अधूरे मानदंड:' : 'Criteria Not Met:'}
                        </p>
                        <ul className="space-y-1">
                          {evaluationResult.failedChecks.map((fail, i) => (
                            <li key={i} className="text-xs text-rose-900 flex items-start gap-2">
                              <span className="text-rose-600 font-bold">✕</span> {fail}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Missing Information */}
                    {evaluationResult.missingInformation?.length > 0 && (
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-gray-800">
                          {language === 'te' ? 'అవసరమైన అదనపు వివరాలు:' : language === 'hi' ? 'अपेक्षित अतिरिक्त विवरण:' : 'Additional Details Needed:'}
                        </p>
                        <ul className="space-y-1">
                          {evaluationResult.missingInformation.map((info, i) => (
                            <li key={i} className="text-xs text-amber-900 flex items-start gap-2">
                              <span className="text-amber-600 font-bold">ℹ</span> {info}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Official Disclaimer */}
                    <div className="pt-2 text-[11px] text-gray-500 border-t border-gray-200/50 flex items-start gap-1.5">
                      <Info size={13} className="flex-shrink-0 mt-0.5 text-gray-400" />
                      <span>{evaluationResult.disclaimer}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* SECTION 4.C: REQUIRED DOCUMENTS CHECKLIST */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="border-b border-gray-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2 text-green-800 mb-1">
                <FileCheck2 size={18} />
                <h2 className="text-lg font-bold text-gray-900">
                  {language === 'te' ? 'అవసరమైన ధ్రువీకరణ పత్రాల చెక్‌లిస్ట్' : language === 'hi' ? 'आवश्यक दस्तावेजों की चेकलिस्ट' : 'Required Documents Checklist'}
                </h2>
              </div>
              <p className="text-xs text-gray-500">
                {language === 'te' ? 'ఈ దరఖాస్తుకు అవసరమైన ఏయే పత్రాలు మీ వద్ద సిద్ధంగా ఉన్నాయో గుర్తించడానికి క్రింద ఎంచుకోండి.' : language === 'hi' ? 'इस आवेदन के लिए आपके पास जो आधिकारिक दस्तावेज मौजूद हैं उन्हें ट्रैक करने के लिए नीचे टिक करें।' : 'Tick the boxes below to track which official documents you already possess for this application.'}
              </p>
            </div>

            {totalDocs > 0 && (
              <span className="text-xs font-semibold px-3 py-1 bg-green-50 text-green-800 rounded-full border border-green-200 self-start sm:self-auto">
                {language === 'te' ? `సిద్ధం: ${checkedCount} / ${totalDocs} పత్రాలు` : language === 'hi' ? `तैयार: ${checkedCount} / ${totalDocs} दस्तावेज` : `Prepared: ${checkedCount} / ${totalDocs} Documents`}
              </span>
            )}
          </div>

          {docs.length === 0 ? (
            <p className="text-xs text-gray-500">
              {language === 'te' ? 'స్థానిక సచివాలయం ద్వారా ప్రామాణిక గుర్తింపు ధృవీకరణ సరిపోతుంది.' : language === 'hi' ? 'स्थानीय सचिवालय द्वारा मानक पहचान सत्यापन पर्याप्त है।' : 'Standard identity documentation verified by local secretariat.'}
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {docs.map((doc, idx) => {
                const isChecked = !!checkedDocuments[doc.name];
                return (
                  <div
                    key={idx}
                    onClick={() => toggleDocumentCheck(doc.name)}
                    className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-start gap-3 select-none ${
                      isChecked
                        ? 'bg-emerald-50/70 border-emerald-300'
                        : 'bg-gray-50/60 border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
                      isChecked
                        ? 'bg-emerald-600 text-white'
                        : 'border border-gray-300 bg-white'
                    }`}>
                      {isChecked && <Check size={13} strokeWidth={3} />}
                    </div>

                    <div className="flex-1 space-y-0.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`text-xs font-bold ${isChecked ? 'text-emerald-950' : 'text-gray-900'}`}>
                          {doc.displayName || doc.name}
                        </span>
                        <span className={`text-[10px] font-semibold px-2 py-0.2 rounded-full ${
                          doc.isOptional
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {doc.isOptional 
                            ? (language === 'te' ? 'ఐచ్ఛికం' : language === 'hi' ? 'वैकल्पिक' : 'Optional') 
                            : (language === 'te' ? 'తప్పనిసరి' : language === 'hi' ? 'अनिवार्य' : 'Mandatory')}
                        </span>
                      </div>
                      {doc.condition && (
                        <p className="text-[11px] text-gray-500 leading-tight">
                          {doc.condition}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* SECTION 4.D: HOW TO APPLY */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="border-b border-gray-100 pb-4">
            <div className="flex items-center gap-2 text-green-800 mb-1">
              <ListOrdered size={18} />
              <h2 className="text-lg font-bold text-gray-900">
                {language === 'te' ? 'దరఖాస్తు విధానం & ప్రక్రియ' : language === 'hi' ? 'आवेदन कैसे करें और प्रक्रिया' : 'How to Apply & Application Procedure'}
              </h2>
            </div>
            <p className="text-xs text-gray-500">
              {language === 'te' ? 'మీ దరఖాస్తును ఎక్కడ మరియు ఎలా సమర్పించాలో స్పష్టమైన దశలవారీ మార్గదర్శకాలు.' : language === 'hi' ? 'अपना आवेदन कहां और कैसे जमा करें, इस पर स्पष्ट चरण-दर-चरण निर्देश।' : 'Clear, scheme-specific instructions on where and how to submit your application.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Mode Box */}
            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200/70 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                {language === 'te' ? 'దరఖాస్తు విధానం' : language === 'hi' ? 'आवेदन मोड' : 'Application Mode'}
              </p>
              <p className="text-sm font-bold text-gray-900">
                {localized.displayMode || activeScheme.howToApply?.mode || 'Online & Offline'}
              </p>
            </div>

            {/* Designated Office */}
            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200/70 space-y-1 md:col-span-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                {language === 'te' ? 'అధికారిక కేంద్రం / కార్యాలయం' : language === 'hi' ? 'अधिकृत केंद्र / कार्यालय' : 'Authorised Center / Office'}
              </p>
              <p className="text-sm font-bold text-gray-900">
                {localized.displayOffice || activeScheme.howToApply?.office || 'Village / Ward Secretariat or Gram Panchayat'}
              </p>
            </div>
          </div>

          {/* Step-by-Step Instructions */}
          {(localized.displaySteps?.length > 0 ? localized.displaySteps : activeScheme.howToApply?.steps || []).length > 0 && (
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700">
                {language === 'te' ? 'దశలవారీ మార్గదర్శకాలు' : language === 'hi' ? 'चरण-दर-चरण निर्देश' : 'Step-by-Step Instructions'}
              </h3>
              <div className="space-y-2.5">
                {(localized.displaySteps?.length > 0 ? localized.displaySteps : activeScheme.howToApply?.steps || []).map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-gray-50/50 border border-gray-100">
                    <span className="w-6 h-6 rounded-full bg-green-800 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                      {idx + 1}
                    </span>
                    <p className="text-xs text-gray-700 leading-relaxed pt-0.5">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Status Tracking & Helpdesk */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {activeScheme.howToApply?.trackingInfo && (
              <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-100 space-y-1">
                <p className="text-xs font-bold text-blue-900 flex items-center gap-1.5">
                  <Search size={14} /> {language === 'te' ? 'దరఖాస్తు స్థితిని పరిశీలించడం' : language === 'hi' ? 'आवेदन की स्थिति ट्रैक करना' : 'Tracking Application Status'}
                </p>
                <p className="text-xs text-blue-800 leading-relaxed">
                  {activeScheme.howToApply.trackingInfo}
                </p>
              </div>
            )}

            {activeScheme.howToApply?.helpContact && (
              <div className="p-4 rounded-2xl bg-green-50/60 border border-green-100 space-y-1">
                <p className="text-xs font-bold text-green-900 flex items-center gap-1.5">
                  <PhoneCall size={14} /> {language === 'te' ? 'అధికారిక హెల్ప్‌డెస్క్ / టోల్-ఫ్రీ' : language === 'hi' ? 'आधिकारिक हेल्पलाइन / टोल-फ्री' : 'Official Helpdesk / Toll-Free'}
                </p>
                <p className="text-xs text-green-800 leading-relaxed font-semibold">
                  {activeScheme.howToApply.helpContact}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* SECTION 4.E: BENEFITS, PRACTICAL GUIDANCE & "WHAT SHOULD I DO NEXT?" */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="border-b border-gray-100 pb-4">
            <div className="flex items-center gap-2 text-green-800 mb-1">
              <Lightbulb size={18} />
              <h2 className="text-lg font-bold text-gray-900">
                {language === 'te' ? 'ప్రయోజనాలు & ఆచరణాత్మక మార్గదర్శకాలు' : language === 'hi' ? 'लाभ और व्यावहारिक मार्गदर्शन' : 'Benefits & Practical Guidance'}
              </h2>
            </div>
            <p className="text-xs text-gray-500">
              {language === 'te' ? 'ప్రయోజనం అందే విధానం, తిరస్కరణను నివారించే చిట్కాలు మరియు తదుపరి చర్యలు.' : language === 'hi' ? 'वितरण तंत्र, अस्वीकृति रोकथाम और अपनी अगली तत्काल कार्रवाई पर आवश्यक सुझाव।' : 'Essential tips on delivery mechanisms, rejection prevention, and your next immediate action.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Intended For & Delivery Mode */}
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-1">
                <p className="text-xs font-bold text-gray-800">
                  {language === 'te' ? 'ఈ పథకం ఎవరికి ఉద్దేశించబడింది?' : language === 'hi' ? 'यह योजना किसके लिए है?' : 'Who is this scheme intended for?'}
                </p>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {activeScheme.benefitsDetails?.intendedFor || (language === 'te' ? 'నిబంధనలకు లోబడి అర్హత కలిగిన పౌరులు మరియు కుటుంబాలు.' : language === 'hi' ? 'पात्र नागरिक और परिवार जो श्रेणी दिशानिर्देशों को पूरा करते हैं।' : 'Eligible citizens and families meeting category guidelines.')}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-1">
                <p className="text-xs font-bold text-gray-800">
                  {language === 'te' ? 'లబ్ధి ఏ విధంగా అందుతుంది?' : language === 'hi' ? 'लाभ कैसे प्रदान किया जाता है?' : 'How is the benefit delivered?'}
                </p>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {activeScheme.benefitsDetails?.deliveryMode || (language === 'te' ? 'బ్యాంక్ ఖాతాలో ప్రత్యక్ష నగదు బదిలీ (DBT) లేదా అధికారిక సేవల రూపంలో.' : language === 'hi' ? 'सत्यापित बैंक खाते में प्रत्यक्ष लाभ अंतरण (DBT) या आधिकारिक सेवा के रूप में।' : 'Direct Benefit Transfer (DBT) into verified bank account.')}
                </p>
              </div>
            </div>

            {/* Common Reasons for Rejection */}
            {(localized.displayRejections?.length > 0 ? localized.displayRejections : activeScheme.benefitsDetails?.rejectionReasons || []).length > 0 && (
              <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-100 space-y-2">
                <p className="text-xs font-bold text-rose-900 flex items-center gap-1.5">
                  <AlertTriangle size={14} /> {language === 'te' ? 'దరఖాస్తు తిరస్కరణకు సాధారణ కారణాలు' : language === 'hi' ? 'आवेदन अस्वीकृति के सामान्य कारण' : 'Common Reasons for Application Rejection'}
                </p>
                <ul className="space-y-1.5">
                  {(localized.displayRejections?.length > 0 ? localized.displayRejections : activeScheme.benefitsDetails?.rejectionReasons || []).map((reason, idx) => (
                    <li key={idx} className="text-xs text-rose-800 flex items-start gap-2">
                      <span className="text-rose-600 font-bold">•</span>
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* "WHAT SHOULD I DO NEXT?" CARD */}
          <div className="bg-gradient-to-r from-green-800 to-emerald-900 rounded-2xl p-6 text-white space-y-3">
            <h3 className="text-base font-bold flex items-center gap-2">
              <Lightbulb size={18} className="text-yellow-300" />
              <span>{language === 'te' ? 'తదుపరి నేను ఏమి చేయాలి?' : language === 'hi' ? 'मुझे आगे क्या करना चाहिए?' : 'What Should I Do Next?'}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="bg-white/10 rounded-xl p-3 space-y-1 border border-white/10">
                <span className="text-[10px] font-bold uppercase tracking-wider text-green-200">
                  {language === 'te' ? 'దశ 1' : language === 'hi' ? 'चरण 1' : 'Step 1'}
                </span>
                <p className="text-xs font-medium leading-snug">
                  {nextStepsList[0]}
                </p>
              </div>

              <div className="bg-white/10 rounded-xl p-3 space-y-1 border border-white/10">
                <span className="text-[10px] font-bold uppercase tracking-wider text-green-200">
                  {language === 'te' ? 'దశ 2' : language === 'hi' ? 'चरण 2' : 'Step 2'}
                </span>
                <p className="text-xs font-medium leading-snug">
                  {nextStepsList[1]}
                </p>
              </div>

              <div className="bg-white/10 rounded-xl p-3 space-y-1 border border-white/10">
                <span className="text-[10px] font-bold uppercase tracking-wider text-green-200">
                  {language === 'te' ? 'దశ 3' : language === 'hi' ? 'चरण 3' : 'Step 3'}
                </span>
                <p className="text-xs font-medium leading-snug">
                  {nextStepsList[2]}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Back Button */}
        <div className="text-center pt-2">
          <button
            type="button"
            onClick={closeSchemeDetails}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-900 text-white font-semibold text-sm rounded-xl shadow-sm transition-all"
          >
            <ArrowLeft size={16} />
            <span>{language === 'te' ? 'పథకాల అర్హత పేజీకి తిరిగి వెళ్లండి' : language === 'hi' ? 'योजना पात्रता पृष्ठ पर वापस लौटें' : 'Return to Scheme Eligibility Overview'}</span>
          </button>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // VIEW: MAIN SCHEME ELIGIBILITY PAGE (SECTIONS 2 & 3)
  // -------------------------------------------------------------------------
  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fadeIn pb-16">
      {/* SECTION 2: TOP SECTION */}
      <div className="space-y-4">
        {/* Header Title & Dynamic Count */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-green-100 text-green-800">
                {language === 'te' ? 'సంక్షేమం & సబ్సిడీలు' : language === 'hi' ? 'कल्याण एवं सब्सिडी' : 'Welfare & Subsidies'}
              </span>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-800 border border-blue-200">
                {language === 'te' ? `${summary.total} అందుబాటులో ఉన్న పథకాలు` : language === 'hi' ? `${summary.total} उपलब्ध योजनाएं` : `${summary.total} Available Schemes`}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight mt-1">
              {language === 'te' ? 'పథకాల అర్హత' : language === 'hi' ? 'योजना पात्रता' : 'Scheme Eligibility'}
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 mt-1 max-w-2xl">
              {language === 'te' ? 'అధికారిక కేంద్ర మరియు ఆంధ్రప్రదేశ్ రాష్ట్ర సంక్షేమ పథకాలను అన్వేషించండి, వర్గాల వారీగా ఫిల్టర్ చేయండి మరియు మీ అర్హతను స్వయంగా తనిఖీ చేసుకోండి.' : language === 'hi' ? 'आधिकारिक केंद्र सरकार और आंध्र प्रदेश राज्य कल्याणकारी योजनाओं को खोजें, श्रेणी के अनुसार फ़िल्टर करें और अपनी पात्रता का मूल्यांकन करें।' : 'Discover official Central Government and Andhra Pradesh State welfare programs, filter by category, and evaluate your eligibility with real-time requirements.'}
            </p>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded-xl transition-all self-start sm:self-auto"
            >
              <RotateCcw size={13} />
              <span>{language === 'te' ? 'అన్ని ఫిల్టర్‌లను తొలగించండి' : language === 'hi' ? 'सभी फ़िल्टर साफ़ करें' : 'Clear All Filters'}</span>
            </button>
          )}
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={language === 'te' ? 'పథకం పేరు లేదా ప్రయోజనాల ద్వారా వెతకండి...' : language === 'hi' ? 'योजना का नाम या लाभ से खोजें...' : 'Search schemes by name or benefits'}
            className="w-full text-xs sm:text-sm rounded-2xl border border-gray-300 py-3.5 pl-11 pr-24 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-green-500 focus:border-green-500 shadow-sm transition-all"
          />
          <Search size={18} className="absolute left-4 top-4 text-gray-400" />
          <button
            type="submit"
            className="absolute right-2 top-2 px-4 py-2 bg-green-800 hover:bg-green-900 text-white text-xs font-semibold rounded-xl shadow-sm transition-colors"
          >
            {language === 'te' ? 'వెతకండి' : language === 'hi' ? 'खोजें' : 'Search'}
          </button>
        </form>
      </div>

      {/* SECTION 3: CENTRAL & ANDHRA PRADESH STATE SCHEME CARDS */}
      <div className="space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400">
          {language === 'te' ? 'ప్రభుత్వ పరిధి ప్రకారం ఫిల్టర్ చేయండి' : language === 'hi' ? 'सरकार के अधिकार क्षेत्र के अनुसार फ़िल्टर करें' : 'Filter by Government Jurisdiction'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Card 1: Central Government Schemes */}
          <div
            onClick={() => setSelectedSchemeType(selectedSchemeType === 'Central' ? 'All' : 'Central')}
            className={`p-6 rounded-2xl border cursor-pointer transition-all duration-200 select-none relative overflow-hidden ${
              selectedSchemeType === 'Central'
                ? 'bg-blue-50/90 border-blue-400 shadow-md ring-2 ring-blue-500/30'
                : 'bg-white border-gray-200 hover:border-blue-300 hover:shadow-sm'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <div className={`p-2 rounded-xl ${selectedSchemeType === 'Central' ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-800'}`}>
                    <Building2 size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base">
                      {language === 'te' ? 'కేంద్ర ప్రభుత్వ పథకాలు' : language === 'hi' ? 'केंद्र सरकार की योजनाएं' : 'Central Government Schemes'}
                    </h3>
                    <p className="text-[11px] text-gray-500 font-medium">
                      {language === 'te' ? 'దేశవ్యాప్త ప్రతిష్టాత్మక పథకాలు' : language === 'hi' ? 'राष्ट्रव्यापी प्रमुख योजनाएं' : 'Nationwide Flagship Missions'}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed pt-1">
                  {language === 'te' ? 'భారత ప్రభుత్వ మంత్రిత్వ శాఖలచే నిర్వహించబడుతూ, ఆంధ్రప్రదేశ్ పౌరులకు వర్తించే కేంద్ర పథకాలు.' : language === 'hi' ? 'भारत सरकार के मंत्रालयों द्वारा वित्तपोषित और आंध्र प्रदेश के पात्र नागरिकों के लिए उपलब्ध केंद्रीय योजनाएं।' : 'Centrally administered initiatives funded by Government of India Ministries available to eligible citizens in Andhra Pradesh.'}
                </p>
              </div>

              <div className="text-right flex flex-col items-end flex-shrink-0">
                <span className="text-2xl font-black text-blue-900">
                  {summary.centralCount}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-100 px-2 py-0.5 rounded-full mt-0.5">
                  {language === 'te' ? 'పథకాలు' : language === 'hi' ? 'योजनाएं' : 'Schemes'}
                </span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-blue-100/80 flex items-center justify-between text-xs font-semibold text-blue-800">
              <span>{selectedSchemeType === 'Central' ? (language === 'te' ? 'కేంద్ర పథకాలను చూస్తున్నారు' : language === 'hi' ? 'केंद्रीय योजनाएं देख रहे हैं' : 'Viewing Central Schemes') : (language === 'te' ? 'కేంద్ర పథకాలను మాత్రమే చూడటానికి క్లిక్ చేయండి' : language === 'hi' ? 'केवल केंद्रीय योजनाएं देखने के लिए क्लिक करें' : 'Click to view Central schemes only')}</span>
              <ChevronRight size={14} className={`transform transition-transform ${selectedSchemeType === 'Central' ? 'rotate-90' : ''}`} />
            </div>
          </div>

          {/* Card 2: Andhra Pradesh State Government Schemes */}
          <div
            onClick={() => setSelectedSchemeType(selectedSchemeType === 'State' ? 'All' : 'State')}
            className={`p-6 rounded-2xl border cursor-pointer transition-all duration-200 select-none relative overflow-hidden ${
              selectedSchemeType === 'State'
                ? 'bg-emerald-50/90 border-emerald-400 shadow-md ring-2 ring-emerald-500/30'
                : 'bg-white border-gray-200 hover:border-emerald-300 hover:shadow-sm'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <div className={`p-2 rounded-xl ${selectedSchemeType === 'State' ? 'bg-emerald-700 text-white' : 'bg-emerald-100 text-emerald-800'}`}>
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base">
                      {language === 'te' ? 'ఆంధ్రప్రదేశ్ రాష్ట్ర పథకాలు' : language === 'hi' ? 'आंध्र प्रदेश राज्य योजनाएं' : 'Andhra Pradesh State Schemes'}
                    </h3>
                    <p className="text-[11px] text-gray-500 font-medium">
                      {language === 'te' ? 'ప్రత్యేక ఏపీ సంక్షేమ కార్యక్రమాలు' : language === 'hi' ? 'विशिष्ट एपी कल्याणकारी योजनाएं' : 'Exclusive AP Welfare Initiatives'}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed pt-1">
                  {language === 'te' ? '26 జిల్లాల స్థానిక నివాసితులకు వర్తించే రాష్ట్ర సంక్షేమం, వ్యవసాయం, పింఛను మరియు విద్యా పథకాలు.' : language === 'hi' ? 'सभी 26 एपी जिलों के स्थायी निवासियों के लिए प्रमुख राज्य कल्याण, कृषि, पेंशन और शिक्षा योजनाएं।' : 'Flagship state welfare, agriculture, pension, and education programs applicable to permanent residents across all 26 AP districts.'}
                </p>
              </div>

              <div className="text-right flex flex-col items-end flex-shrink-0">
                <span className="text-2xl font-black text-emerald-900">
                  {summary.stateCount}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full mt-0.5">
                  {language === 'te' ? 'పథకాలు' : language === 'hi' ? 'योजनाएं' : 'Schemes'}
                </span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-emerald-100/80 flex items-center justify-between text-xs font-semibold text-emerald-800">
              <span>{selectedSchemeType === 'State' ? (language === 'te' ? 'ఏపీ రాష్ట్ర పథకాలను చూస్తున్నారు' : language === 'hi' ? 'एपी राज्य योजनाएं देख रहे हैं' : 'Viewing AP State Schemes') : (language === 'te' ? 'ఏపీ పథకాలను మాత్రమే చూడటానికి క్లిక్ చేయండి' : language === 'hi' ? 'केवल एपी योजनाएं देखने के लिए क्लिक करें' : 'Click to view AP schemes only')}</span>
              <ChevronRight size={14} className={`transform transition-transform ${selectedSchemeType === 'State' ? 'rotate-90' : ''}`} />
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2 (CONT): 12 SCHEME CATEGORIES SELECTOR */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400">
            {language === 'te' ? `రంగం & వర్గం ప్రకారం ఫిల్టర్ చేయండి (${CANONICAL_CATEGORIES.length - 1} వర్గాలు)` : language === 'hi' ? `क्षेत्र और श्रेणी के अनुसार फ़िल्टर करें (${CANONICAL_CATEGORIES.length - 1} श्रेणियां)` : `Filter by Sector & Category (${CANONICAL_CATEGORIES.length - 1} Categories)`}
          </h2>
          {selectedCategory !== 'All' && (
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="text-xs font-semibold text-green-800 hover:underline"
            >
              {language === 'te' ? 'అన్ని వర్గాలను చూపించు' : language === 'hi' ? 'सभी श्रेणियां दिखाएं' : 'Show All Categories'}
            </button>
          )}
        </div>

        {/* Category Pill Buttons with Dynamic Database Counts */}
        <div className="flex flex-wrap gap-2">
          {CANONICAL_CATEGORIES.map(cat => {
            const count = cat === 'All' ? summary.total : (summary.categoryCounts?.[cat] || 0);
            const isSelected = selectedCategory === cat;
            const catLabel = cat === 'All' 
              ? (language === 'te' ? 'అన్నీ' : language === 'hi' ? 'सभी' : 'All') 
              : (SCHEME_CATEGORY_TRANSLATIONS[cat]?.[language] || cat);

            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-green-800 text-white shadow-sm ring-2 ring-green-600/30'
                    : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                <span>{catLabel}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                  isSelected ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* SECTION 6: SCHEME CARDS LISTING WITH DYNAMIC COUNTS */}
      <div className="space-y-4">
        {/* Results Header */}
        <div className="flex items-center justify-between text-xs text-gray-500 border-b border-gray-100 pb-3">
          <span className="font-semibold text-gray-700">
            {language === 'te' 
              ? `${displaySchemes.length} పథకాలు చూపబడుతున్నాయి`
              : language === 'hi'
              ? `${displaySchemes.length} योजनाएं प्रदर्शित`
              : <><strong className="text-gray-900">{displaySchemes.length}</strong> {displaySchemes.length === 1 ? 'Scheme' : 'Schemes'} showing</>}
            {selectedSchemeType !== 'All' && ` (${selectedSchemeType === 'Central' ? (language === 'te' ? 'కేంద్ర' : language === 'hi' ? 'केंद्रीय' : 'Central') : (language === 'te' ? 'రాష్ట్ర' : language === 'hi' ? 'राज्य' : 'State')} ${language === 'te' ? 'ప్రభుత్వం' : language === 'hi' ? 'सरकार' : 'Government'})`}
            {selectedCategory !== 'All' && ` — ${SCHEME_CATEGORY_TRANSLATIONS[selectedCategory]?.[language] || selectedCategory}`}
          </span>

          {hasActiveFilters && (
            <span className="text-[11px] text-gray-400">
              {language === 'te' ? 'ఫిల్టర్‌లు వర్తింపజేయబడ్డాయి' : language === 'hi' ? 'फ़िल्टर सक्रिय' : 'Filters Active'}
            </span>
          )}
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="py-16 text-center">
            <LoadingSpinner message={language === 'te' ? 'డేటాబేస్ నుండి ధృవీకరించబడిన ప్రభుత్వ పథకాలను లోడ్ చేస్తోంది...' : language === 'hi' ? 'डेटाबेस से सत्यापित सरकारी योजनाओं को लोड किया जा रहा है...' : 'Fetching verified government schemes from MongoDB...'} />
          </div>
        ) : error ? (
          /* Error State */
          <div className="p-8 text-center bg-rose-50 rounded-3xl border border-rose-200 space-y-3">
            <AlertTriangle size={32} className="text-rose-600 mx-auto" />
            <h3 className="text-base font-bold text-rose-900">
              {language === 'te' ? 'ప్రభుత్వ పథకాలను లోడ్ చేయడం సాధ్యం కాలేదు' : language === 'hi' ? 'सरकारी योजनाओं को लोड करने में असमर्थ' : 'Unable to load government schemes'}
            </h3>
            <p className="text-xs text-rose-700 max-w-md mx-auto">{error}</p>
            <button
              type="button"
              onClick={fetchSchemes}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-rose-800 text-white text-xs font-semibold rounded-xl hover:bg-rose-900 transition-colors"
            >
              <RotateCcw size={13} />
              <span>{language === 'te' ? 'మళ్లీ ప్రయత్నించండి' : language === 'hi' ? 'पुनः प्रयास करें' : 'Retry Loading'}</span>
            </button>
          </div>
        ) : displaySchemes.length === 0 ? (
          /* Empty Search State */
          <div className="p-12 text-center bg-white rounded-3xl border border-gray-200/80 space-y-4">
            <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mx-auto text-gray-400">
              <Search size={24} />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-gray-900">
                {language === 'te' ? 'మీ ప్రమాణాలకు సరిపోలే పథకాలు ఏవీ కనుగొనబడలేదు' : language === 'hi' ? 'आपके मानदंडों से मेल खाती कोई योजना नहीं मिली' : 'No schemes found matching your criteria'}
              </h3>
              <p className="text-xs text-gray-500 max-w-md mx-auto">
                {language === 'te' ? 'వేరే పదాలతో వెతకడానికి ప్రయత్నించండి లేదా వర్గం ఫిల్టర్‌ను మార్చండి.' : language === 'hi' ? 'विभिन्न कीवर्ड के साथ खोजने का प्रयास करें या श्रेणी फ़िल्टर बदलें।' : 'Try searching with different keywords, changing the category filter, or viewing both Central and State schemes.'}
              </p>
            </div>
            <button
              type="button"
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-green-800 text-white text-xs font-semibold rounded-xl hover:bg-green-900 transition-colors shadow-sm"
            >
              <RotateCcw size={13} />
              <span>{language === 'te' ? 'అన్ని ఫిల్టర్‌లను రీసెట్ చేయండి' : language === 'hi' ? 'सभी फ़िल्टर रीसेट करें' : 'Reset All Filters'}</span>
            </button>
          </div>
        ) : (
          /* Scheme Cards Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {displaySchemes.map((scheme) => (
              <SchemeCard
                key={scheme._id}
                scheme={scheme}
                onSelectScheme={openSchemeDetails}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
