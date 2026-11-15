import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  Send,
  MessageSquare,
  RotateCcw, 
  AlertCircle, 
  MapPin, 
  Building2, 
  CheckSquare, 
  Clock, 
  TrendingUp, 
  FileText,
  Search,
  XCircle,
  AlertTriangle,
  User,
  Calendar,
  ExternalLink,
  ShieldCheck,
  Layers,
  ArrowRight,
  HelpCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  History
} from 'lucide-react';
import aiService from '../../services/aiService';
import LoadingSpinner from '../../components/LoadingSpinner';
import StatusBadge from '../../components/StatusBadge';
import { getCategoryIcon, formatDate } from '../../utils/helpers';
import { useLanguage } from '../../context/LanguageContext';

const CATEGORIES = [
  'All',
  'Water Supply',
  'Road Problems',
  'Sanitation & Drainage',
  'Electricity',
  'Healthcare',
  'Education',
  'Public Issues',
  'Other'
];

// Clickable Suggested Questions (from official requirements) in English, Telugu, Hindi
const SUGGESTED_QUESTIONS_DATA = {
  en: [
    { text: 'How can we solve water shortages in a village?', icon: '💧', category: 'Water' },
    { text: 'Which complaints need urgent attention?', icon: '⚠️', category: 'Urgent' },
    { text: 'Why are road complaints increasing?', icon: '🛣️', category: 'Roads' },
    { text: 'Which areas have repeated sanitation problems?', icon: '🧹', category: 'Sanitation' },
    { text: 'How can we help unemployed rural youth?', icon: '💼', category: 'Livelihood' },
    { text: 'Which government schemes could help people affected by a particular problem?', icon: '🏛️', category: 'Schemes' },
    { text: 'What actions should be prioritised for rural development?', icon: '📈', category: 'Planning' }
  ],
  te: [
    { text: 'గ్రామంలో నీటి కొరతను ఎలా పరిష్కరించవచ్చు?', icon: '💧', category: 'మంచినీరు' },
    { text: 'ఏ ఫిర్యాదులపై తక్షణ శ్రద్ధ అవసరం?', icon: '⚠️', category: 'అత్యవసరం' },
    { text: 'రోడ్ల సమస్యలపై ఫిర్యాదులు ఎందుకు పెరుగుతున్నాయి?', icon: '🛣️', category: 'రహదారులు' },
    { text: 'పారిశుద్ధ్య సమస్యలు పదేపదే వస్తున్న ప్రాంతాలు ఏవి?', icon: '🧹', category: 'పారిశుద్ధ్యం' },
    { text: 'గ్రామీణ నిరుద్యోగ యువతకు ఎలా సహాయం చేయవచ్చు?', icon: '💼', category: 'ఉపాధి' },
    { text: 'సమస్యలతో బాధపడుతున్న ప్రజలకు ఏ ప్రభుత్వ పథకాలు సహాయపడతాయి?', icon: '🏛️', category: 'పథకాలు' },
    { text: 'గ్రామీణాభివృద్ధికి ఏ చర్యలకు ప్రాధాన్యత ఇవ్వాలి?', icon: '📈', category: 'ప్రణాళిక' }
  ],
  hi: [
    { text: 'गांव में पानी की कमी को कैसे दूर किया जा सकता है?', icon: '💧', category: 'जल आपूर्ति' },
    { text: 'किन शिकायतों पर तत्काल ध्यान देने की आवश्यकता है?', icon: '⚠️', category: 'अति आवश्यक' },
    { text: 'सड़कों से जुड़ी शिकायतें क्यों बढ़ रही हैं?', icon: '🛣️', category: 'सड़कें' },
    { text: 'किन क्षेत्रों में बार-बार स्वच्छता की समस्याएं आ रही हैं?', icon: '🧹', category: 'स्वच्छता' },
    { text: 'ग्रामीण बेरोजगार युवाओं की मदद कैसे की जा सकती है?', icon: '💼', category: 'रोजगार' },
    { text: 'किसी विशेष समस्या से प्रभावित लोगों की मदद कौन सी सरकारी योजनाएं कर सकती हैं?', icon: '🏛️', category: 'योजनाएं' },
    { text: 'ग्रामीण विकास के लिए किन कार्यों को प्राथमिकता दी जानी चाहिए?', icon: '📈', category: 'नियोजन' }
  ]
};

export default function AIInsights() {
  // Interactive AI Assistant State
  const [question, setQuestion] = useState('');
  const [asking, setAsking] = useState(false);
  const [activeAnswer, setActiveAnswer] = useState(null);
  const [activeQuestion, setActiveQuestion] = useState('');
  const [queryError, setQueryError] = useState('');
  const [queryHistory, setQueryHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  // Historical Complaint-Level AI Diagnoses State
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showDiagnoses, setShowDiagnoses] = useState(true);
  const [expandedCardIds, setExpandedCardIds] = useState({});

  const toggleCardExpanded = (id) => setExpandedCardIds(prev => ({ ...prev, [id]: !prev[id] }));

  const answerRef = useRef(null);
  const { t, tDept, tCategory, tPriority, language, tProblem, tAnalysis, tSolution, tAction, tLocation, tComplaintDesc, tCause, tStep, tEstTime } = useLanguage();

  const suggestedQuestions = SUGGESTED_QUESTIONS_DATA[language] || SUGGESTED_QUESTIONS_DATA.en;

  useEffect(() => {
    document.title = "AI Insights & Decision Support | GeoAI Rural";
    fetchCategoryInsights();
  }, [language]);

  const fetchCategoryInsights = async (forceRefresh = false) => {
    try {
      setLoading(true);
      const res = await aiService.getCategoryInsights({ language, refresh: forceRefresh });
      if (res.data?.success) {
        setInsights(res.data.insights || []);
      }
    } catch (err) {
      console.error("Failed to fetch AI insights:", err);
    } finally {
      setLoading(false);
    }
  };

  // Submit natural language question to AI Assistant
  const handleAskQuestion = async (overrideQuery = null) => {
    const q = (overrideQuery || question).trim();
    if (!q || asking) return;

    try {
      setAsking(true);
      setQueryError('');
      setActiveQuestion(q);

      const res = await aiService.askQuestion(q, {}, language);

      if (res.data?.success && res.data?.answer) {
        const newEntry = {
          question: q,
          answer: res.data.answer,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setActiveAnswer(res.data.answer);
        setQueryHistory(prev => [newEntry, ...prev.filter(item => item.question !== q)]);
        setQuestion('');

        // Smooth scroll to answer
        setTimeout(() => {
          answerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      } else {
        setQueryError(res.data?.message || 'Unable to generate an AI answer. Please try again.');
      }
    } catch (err) {
      console.error('AI query error:', err);
      const errMsg = err.response?.data?.message || 'Failed to reach AI Decision Support. Please verify network connection or try again.';
      setQueryError(errMsg);
    } finally {
      setAsking(false);
    }
  };

  // Handle Enter key submission
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAskQuestion();
    }
  };

  // Filter existing complaint-level insights
  const filteredInsights = insights.filter((item) => {
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return matchesCat;

    const matchesSearch = 
      item.problemIdentified?.toLowerCase().includes(q) ||
      item.analysis?.toLowerCase().includes(q) ||
      item.recommendedSolution?.toLowerCase().includes(q) ||
      item.immediateAction?.toLowerCase().includes(q) ||
      item.affectedLocation?.toLowerCase().includes(q) ||
      item.category?.toLowerCase().includes(q) ||
      item.supportingData?.complaintId?.toLowerCase().includes(q) ||
      item.supportingData?.description?.toLowerCase().includes(q);

    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      
      {/* ========================================================================= */}
      {/* 1. PAGE HEADER                                                            */}
      {/* ========================================================================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-green-800 bg-green-100 px-2.5 py-0.5 rounded-full flex items-center gap-1.5">
              <Sparkles size={11} className="text-green-700" />
              {t('aiInsightsPage.tag', 'Interactive Decision Support')}
            </span>
            <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              ● {t('aiInsightsPage.onlineAssistant', 'Online Assistant')}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">
            {t('aiInsightsPage.title', 'AI Insights & Decision Support')}
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            {t('aiInsightsPage.subtitle', 'Ask natural language questions about village problems, complaints, water supply, roads, sanitation, or schemes to receive data-grounded administrative solutions.')}
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {queryHistory.length > 0 && (
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="px-3.5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <History size={13} />
              {t('aiInsightsPage.sessionHistory', 'Session History')} ({queryHistory.length})
            </button>
          )}

          <button
            onClick={() => fetchCategoryInsights(true)}
            disabled={loading}
            className="px-3.5 py-2 bg-green-800 hover:bg-green-900 text-white rounded-xl text-xs font-semibold flex items-center gap-2 shadow-xs disabled:opacity-60 transition-colors"
          >
            <RotateCcw size={13} className={loading ? 'animate-spin' : ''} />
            {t('aiInsightsPage.refreshLive', 'Refresh Complaints')}
          </button>
        </div>
      </div>

      {/* Advisory Notice Banner */}
      <div className="p-4 rounded-xl bg-green-50/80 border border-green-200 text-xs text-green-900 flex items-start gap-3 shadow-xs">
        <ShieldCheck size={18} className="text-green-700 flex-shrink-0 mt-0.5" />
        <div>
          <strong>{t('aiInsightsPage.advisoryNoticeTitle', 'Institutional Governance Advisory:')}</strong>{' '}
          {t('aiInsightsPage.advisoryNoticeDesc', 'The problem diagnoses, causal analyses, and recommended action plans below are synthesized dynamically by the GeoAI Intelligence Engine grounded in real MongoDB citizen complaints and verified government welfare schemes. They serve as advisory support to assist administrative officers in prioritizing rapid field response.')}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. INTERACTIVE AI QUESTION INPUT BOX                                      */}
      {/* ========================================================================= */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-green-200 shadow-md space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
            <MessageSquare size={17} className="text-green-700" />
            <span>{language === 'te' ? 'GeoAI సహాయకుడిని అడగండి' : language === 'hi' ? 'GeoAI सहायक से पूछें' : 'Ask GeoAI Assistant'}</span>
          </div>
          <span className="text-[11px] text-gray-400 font-medium">
            {language === 'te' ? 'సహజ భాషా నిర్ణయ మద్దతు' : language === 'hi' ? 'प्राकृतिक भाषा निर्णय समर्थन' : 'Natural Language Decision Support'}
          </span>
        </div>

        {/* Question Text Area / Input */}
        <div className="relative">
          <textarea
            rows={3}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={asking}
            placeholder={language === 'te' 
              ? 'సహజ భాషలో మీ ప్రశ్నను టైప్ చేయండి (ఉదా: "గ్రామంలో నీటి కొరతను ఎలా పరిష్కరించవచ్చు?" లేదా "ఏ ఫిర్యాదులపై తక్షణ శ్రద్ధ అవసరం?")...'
              : language === 'hi'
              ? 'प्राकृतिक भाषा में अपना प्रश्न टाइप करें (उदा: "गांव में पानी की कमी को कैसे दूर किया जा सकता है?" या "किन शिकायतों पर तत्काल ध्यान देने की आवश्यकता है?")...'
              : "Type your question in natural language (e.g. 'How can we solve water shortages in a village?' or 'Which complaints need urgent attention in Krishna?')..."}
            className="w-full text-xs sm:text-sm rounded-xl border border-gray-300 p-3.5 pr-28 text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-green-600 focus:border-green-600 resize-none disabled:bg-gray-50"
          />

          <div className="absolute right-3 bottom-3 flex items-center gap-2">
            {question && (
              <button
                type="button"
                onClick={() => setQuestion('')}
                className="text-xs text-gray-400 hover:text-gray-600 p-1"
                title={t('aiInsightsPage.clearInput', 'Clear input')}
              >
                <XCircle size={15} />
              </button>
            )}

            <button
              onClick={() => handleAskQuestion()}
              disabled={asking || !question.trim()}
              className="px-4 py-2 bg-green-700 hover:bg-green-800 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {asking ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>{language === 'te' ? 'పరిశీలిస్తోంది...' : language === 'hi' ? 'प्रक्रिया जारी...' : 'Processing...'}</span>
                </>
              ) : (
                <>
                  <Send size={13} />
                  <span>{language === 'te' ? 'AI ని అడగండి' : language === 'hi' ? 'AI से पूछें' : 'Ask AI'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-gray-400">
          <span>{language === 'te' ? <>సమర్పించడానికి <kbd className="px-1.5 py-0.5 rounded bg-gray-100 border border-gray-200 text-gray-600 font-mono text-[10px]">Enter ↵</kbd> నొక్కండి</> : language === 'hi' ? <>सबमिट करने के लिए <kbd className="px-1.5 py-0.5 rounded bg-gray-100 border border-gray-200 text-gray-600 font-mono text-[10px]">Enter ↵</kbd> दबाएं</> : <>Press <kbd className="px-1.5 py-0.5 rounded bg-gray-100 border border-gray-200 text-gray-600 font-mono text-[10px]">Enter ↵</kbd> to submit</>}</span>
          <span>{language === 'te' ? 'నిజమైన MongoDB రికార్డులపై మాత్రమే ఆధారపడింది' : language === 'hi' ? 'वास्तविक MongoDB रिकॉर्ड पर कड़ाई से आधारित' : 'Strictly grounded in real MongoDB records'}</span>
        </div>

        {/* Clickable Suggested Questions */}
        <div className="pt-2 border-t border-gray-100 space-y-2">
          <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wide block">
            {language === 'te' ? 'అధికారుల కోసం సూచించిన ప్రశ్నలు:' : language === 'hi' ? 'अधिकारियों के लिए अनुशंसित प्रश्न:' : 'Suggested Questions for Officers:'}
          </span>
          <div className="flex flex-wrap gap-2">
            {suggestedQuestions.map((item, idx) => (
              <button
                key={idx}
                type="button"
                disabled={asking}
                onClick={() => {
                  setQuestion(item.text);
                  handleAskQuestion(item.text);
                }}
                className="text-left text-xs bg-gray-50 hover:bg-green-50 hover:border-green-300 text-gray-700 hover:text-green-900 border border-gray-200 rounded-lg px-3 py-1.5 transition-all flex items-center gap-1.5 disabled:opacity-50"
              >
                <span>{item.icon}</span>
                <span>{item.text}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Error message */}
        {queryError && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
            <AlertCircle size={15} className="flex-shrink-0 text-red-600" />
            <span>{queryError}</span>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* 3. SESSION HISTORY DRAWER / ACCORDION                                      */}
      {/* ========================================================================= */}
      {showHistory && queryHistory.length > 0 && (
        <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm space-y-3">
          <div className="flex items-center justify-between border-b border-gray-100 pb-2">
            <span className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
              <History size={14} className="text-gray-500" /> {t('aiInsightsPage.activeInquiries', 'Active Session Inquiries')} ({queryHistory.length})
            </span>
            <button
              onClick={() => setQueryHistory([])}
              className="text-[11px] text-red-600 hover:text-red-800 font-medium"
            >
              {t('aiInsightsPage.clearSession', 'Clear Session')}
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
            {queryHistory.map((item, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setActiveQuestion(item.question);
                  setActiveAnswer(item.answer);
                  setTimeout(() => {
                    answerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }, 50);
                }}
                className={`p-2.5 rounded-lg text-left border transition-all text-xs flex flex-col justify-between ${
                  activeQuestion === item.question
                    ? 'bg-green-50 border-green-300 text-green-950 font-semibold'
                    : 'bg-gray-50 hover:bg-gray-100 border-gray-200 text-gray-700'
                }`}
              >
                <span className="line-clamp-2">{item.question}</span>
                <span className="text-[10px] text-gray-400 mt-1">{item.timestamp}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. ACTIVE AI ANSWER - 10 STRUCTURED SECTIONS                              */}
      {/* ========================================================================= */}
      <div ref={answerRef}>
        {asking && (
          <div className="bg-white rounded-2xl border border-green-200 shadow-md p-10 text-center space-y-3">
            <div className="w-10 h-10 border-3 border-green-700 border-t-transparent rounded-full animate-spin mx-auto" />
            <h3 className="text-sm font-bold text-gray-800">
              {language === 'te' ? 'MongoDB ఫిర్యాదులు & సంక్షేమ పథకాలను విశ్లేషిస్తోంది...' : language === 'hi' ? 'MongoDB शिकायतों और कल्याणकारी योजनाओं का विश्लेषण जारी...' : 'Querying MongoDB Complaints & Schemes...'}
            </h3>
            <p className="text-xs text-gray-500 max-w-md mx-auto">
              {language === 'te' ? 'నిజమైన ప్రజా సమస్యలను విశ్లేషించి, ధృవీకరించబడిన ప్రభుత్వ పథకాలతో సరిపోల్చి 10-విభాగాల నిర్ణయ మద్దతును సిద్ధం చేస్తోంది.' : language === 'hi' ? 'वास्तविक शिकायतों का विश्लेषण, सत्यापित सरकारी योजनाओं से मिलान और 10-चरणीय निर्णय समर्थन तैयार किया जा रहा है।' : 'Analyzing real grievances, cross-referencing verified government schemes, and synthesizing 10-section decision support.'}
            </p>
          </div>
        )}

        {activeAnswer && !asking && (
          <div className="bg-white rounded-2xl border-2 border-green-600/30 shadow-lg p-6 sm:p-7 space-y-6">
            
            {/* Answer Header */}
            <div className="border-b border-gray-100 pb-4 space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-green-900 bg-green-100 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1 self-start">
                  <Sparkles size={11} className="text-green-700" />
                  {language === 'te' ? 'నిర్మాణాత్మక నిర్ణయ ఫలితం' : language === 'hi' ? 'संरचित निर्णय आउटपुट' : 'Structured Decision Output'}
                </span>
                
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[11px] text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded-full font-mono">
                    {activeAnswer.aiModel}
                  </span>
                  {activeAnswer.dataEvidence?.complaintMatchesFound !== undefined && (
                    <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                      {language === 'te' ? `✓ ${activeAnswer.dataEvidence.complaintMatchesFound} ఫిర్యాదులు & ${activeAnswer.dataEvidence.schemeMatchesFound} పథకాల ఆధారాలు` : language === 'hi' ? `✓ ${activeAnswer.dataEvidence.complaintMatchesFound} शिकायतें और ${activeAnswer.dataEvidence.schemeMatchesFound} योजनाएं आधारित` : `✓ ${activeAnswer.dataEvidence.complaintMatchesFound} Complaints & ${activeAnswer.dataEvidence.schemeMatchesFound} Schemes Grounded`}
                    </span>
                  )}
                </div>
              </div>

              <h2 className="text-base sm:text-lg font-bold text-gray-900 flex items-start gap-2">
                <span className="text-green-700 text-lg">Q:</span>
                <span>{activeQuestion}</span>
              </h2>

              {activeAnswer.dataEvidence?.dataSourceSummary && (
                <div className="text-[11px] text-gray-500 bg-slate-50 p-2.5 rounded-lg border border-slate-200 flex items-center gap-2">
                  <Layers size={13} className="text-gray-500 flex-shrink-0" />
                  <span>{activeAnswer.dataEvidence.dataSourceSummary}</span>
                </div>
              )}
            </div>

            {/* 10 STRUCTURED SECTIONS */}
            <div className="grid grid-cols-1 gap-5">
              
              {/* SECTION 1: PROBLEM SUMMARY */}
              <div className="bg-red-50/60 border border-red-200 rounded-xl p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-red-950 uppercase tracking-wide">
                  <AlertCircle size={15} className="text-red-700 flex-shrink-0" />
                  <span>{language === 'te' ? '1. సమస్య సారాంశం (Problem Summary)' : language === 'hi' ? '1. समस्या का सारांश (Problem Summary)' : '1. Problem Summary'}</span>
                </div>
                <p className="text-xs sm:text-sm text-gray-800 leading-relaxed font-medium">
                  {activeAnswer.problemSummary}
                </p>
              </div>

              {/* SECTION 2: POSSIBLE CAUSES (Facts vs Assumptions) */}
              <div className="bg-amber-50/40 border border-amber-200 rounded-xl p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-950 uppercase tracking-wide">
                    <HelpCircle size={15} className="text-amber-700 flex-shrink-0" />
                    <span>{language === 'te' ? '2. సంభవనీయ కారణాలు (వాస్తవాలు vs అంచనాలు)' : language === 'hi' ? '2. संभावित कारण (तथ्य बनाम अनुमान)' : '2. Possible Causes (Facts vs. Assumptions)'}</span>
                  </div>
                  <span className="text-[10px] text-amber-800 font-medium">
                    {language === 'te' ? 'ప్రాజెక్ట్ డేటా ఆధారంగా నిర్ధారించబడింది' : language === 'hi' ? 'परियोजना डेटा से प्रमाणित' : 'Substantiated from project data'}
                  </span>
                </div>

                <div className="space-y-2">
                  {(activeAnswer.possibleCauses || []).map((causeItem, cIdx) => (
                    <div key={cIdx} className="bg-white p-3 rounded-lg border border-amber-200/70 text-xs space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-semibold text-gray-900 leading-snug">
                          {causeItem.cause}
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${
                          causeItem.isFact 
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' 
                            : 'bg-gray-100 text-gray-700 border border-gray-300'
                        }`}>
                          {causeItem.badge || (causeItem.isFact ? (language === 'te' ? 'డేటాబేస్ వాస్తవం' : language === 'hi' ? 'डेटाबेस तथ्य' : 'Database Fact') : (language === 'te' ? 'సాంకేతిక అంచనా' : language === 'hi' ? 'तकनीकी अनुमान' : 'Technical Assumption'))}
                        </span>
                      </div>
                      {causeItem.explanation && (
                        <p className="text-[11px] text-gray-500 italic">
                          {language === 'te' ? 'హేతువు:' : language === 'hi' ? 'तर्क:' : 'Rationale:'} {causeItem.explanation}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION 3: RECOMMENDED SOLUTION */}
              <div className="bg-green-50/60 border border-green-300 rounded-xl p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-green-950 uppercase tracking-wide">
                  <CheckSquare size={15} className="text-green-800 flex-shrink-0" />
                  <span>{language === 'te' ? '3. సిఫార్సు చేసిన పరిష్కారం (Recommended Solution)' : language === 'hi' ? '3. अनुशंसित समाधान (Recommended Solution)' : '3. Recommended Solution'}</span>
                </div>
                <p className="text-xs sm:text-sm text-gray-800 leading-relaxed font-medium">
                  {activeAnswer.recommendedSolution}
                </p>
              </div>

              {/* SECTION 4 & 5: PRIORITY LEVEL & RECOMMENDED DEPARTMENT */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* 4. Priority Level */}
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                      {language === 'te' ? '4. ప్రాధాన్యత స్థాయి' : language === 'hi' ? '4. प्राथमिकता स्तर' : '4. Priority Level'}
                    </span>
                    <span className={`text-xs font-bold px-3 py-0.5 rounded-full ${
                      activeAnswer.priorityLevel?.level === 'High' || activeAnswer.priorityLevel?.level === 'Critical'
                        ? 'bg-red-100 text-red-800 border border-red-300'
                        : activeAnswer.priorityLevel?.level === 'Medium'
                        ? 'bg-amber-100 text-amber-800 border border-amber-300'
                        : 'bg-green-100 text-green-800 border border-green-300'
                    }`}>
                      {tPriority ? tPriority(activeAnswer.priorityLevel?.level) : activeAnswer.priorityLevel?.level} {language === 'te' ? 'ప్రాధాన్యత' : language === 'hi' ? 'प्राथमिकता' : 'Priority'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    <strong>{language === 'te' ? 'కారణం:' : language === 'hi' ? 'कारण:' : 'Reason:'}</strong> {activeAnswer.priorityLevel?.reason}
                  </p>
                </div>

                {/* 5. Recommended Department */}
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 space-y-2">
                  <span className="text-xs font-bold text-gray-700 uppercase tracking-wide block">
                    {language === 'te' ? '5. సిఫార్సు చేసిన విభాగం' : language === 'hi' ? '5. अनुशंसित विभाग' : '5. Recommended Department'}
                  </span>
                  <div className="flex items-start gap-2 text-xs font-bold text-green-900">
                    <Building2 size={16} className="text-green-700 flex-shrink-0 mt-0.5" />
                    <span>{tDept ? tDept(activeAnswer.recommendedDepartment?.name) : activeAnswer.recommendedDepartment?.name}</span>
                  </div>
                  {activeAnswer.recommendedDepartment?.role && (
                    <p className="text-[11px] text-gray-500">
                      <strong>{language === 'te' ? 'పరిధి / బాధ్యత:' : language === 'hi' ? 'अधिकार क्षेत्र:' : 'Mandate:'}</strong> {activeAnswer.recommendedDepartment.role}
                    </p>
                  )}
                </div>

              </div>

              {/* SECTION 6: ACTION PLAN (First, Next, Afterward) */}
              <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-gray-800 uppercase tracking-wide">
                  <Clock size={15} className="text-green-700" />
                  <span>{language === 'te' ? '6. కార్యాచరణ ప్రణాళిక (క్షేత్ర స్థాయి అమలు ప్రణాళిక)' : language === 'hi' ? '6. चरणबद्ध कार्य योजना (क्षेत्रीय क्रियान्वयन योजना)' : '6. Structured Action Plan (Field Execution Roadmap)'}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {/* First */}
                  <div className="p-3.5 rounded-lg bg-red-50/50 border border-red-200 space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-red-800 bg-red-100 px-2 py-0.5 rounded">
                      {language === 'te' ? 'దశ 1: ప్రారంభం (24-48 గంటలు)' : language === 'hi' ? 'चरण 1: तत्काल (24-48 घंटे)' : 'Phase 1: First (24-48 Hours)'}
                    </span>
                    <p className="text-xs text-gray-800 pt-1 leading-snug">
                      {activeAnswer.actionPlan?.immediate}
                    </p>
                  </div>

                  {/* Next */}
                  <div className="p-3.5 rounded-lg bg-amber-50/50 border border-amber-200 space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
                      {language === 'te' ? 'దశ 2: తదుపరి (1-2 వారాలు)' : language === 'hi' ? 'चरण 2: मध्यकालिक (1-2 सप्ताह)' : 'Phase 2: Next (1-2 Weeks)'}
                    </span>
                    <p className="text-xs text-gray-800 pt-1 leading-snug">
                      {activeAnswer.actionPlan?.shortTerm}
                    </p>
                  </div>

                  {/* Afterward */}
                  <div className="p-3.5 rounded-lg bg-green-50/50 border border-green-200 space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-green-800 bg-green-100 px-2 py-0.5 rounded">
                      {language === 'te' ? 'దశ 3: దీర్ఘకాలిక (స్థిరమైన చర్యలు)' : language === 'hi' ? 'चरण 3: दीर्घकालिक (स्थायी समाधान)' : 'Phase 3: Afterward (Sustainable)'}
                    </span>
                    <p className="text-xs text-gray-800 pt-1 leading-snug">
                      {activeAnswer.actionPlan?.afterward}
                    </p>
                  </div>
                </div>
              </div>

              {/* SECTION 7: REQUIRED RESOURCES */}
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 space-y-2">
                <span className="text-xs font-bold text-gray-700 uppercase tracking-wide block">
                  {language === 'te' ? '7. అవసరమైన వనరులు, పరికరాలు & తనిఖీలు' : language === 'hi' ? '7. आवश्यक संसाधन, उपकरण एवं निरीक्षण' : '7. Required Resources, Equipment & Inspections'}
                </span>
                <div className="flex flex-wrap gap-2">
                  {(activeAnswer.requiredResources || []).map((resItem, rIdx) => (
                    <span key={rIdx} className="text-xs bg-white text-gray-800 border border-gray-300 rounded-lg px-2.5 py-1 flex items-center gap-1.5 shadow-2xs font-medium">
                      <CheckCircle2 size={12} className="text-green-600 flex-shrink-0" />
                      {resItem}
                    </span>
                  ))}
                </div>
              </div>

              {/* SECTION 8: RELEVANT COMPLAINTS (FROM DATABASE) */}
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-gray-800 uppercase tracking-wide">
                    <FileText size={15} className="text-slate-700" />
                    <span>{language === 'te' ? `8. డేటాబేస్ నుండి సంబంధిత ఫిర్యాదులు (${activeAnswer.relevantComplaints?.length || 0})` : language === 'hi' ? `8. लाइव डेटाबेस से प्रासंगिक शिकायतें (${activeAnswer.relevantComplaints?.length || 0})` : `8. Relevant Complaints from Live Database (${activeAnswer.relevantComplaints?.length || 0})`}</span>
                  </div>
                  <span className="text-[11px] text-gray-500 font-medium">
                    {language === 'te' ? 'ధృవీకరించబడిన MongoDB రికార్డులు' : language === 'hi' ? 'सत्यापित MongoDB रिकॉर्ड' : 'Verified MongoDB Records'}
                  </span>
                </div>

                {(!activeAnswer.relevantComplaints || activeAnswer.relevantComplaints.length === 0) ? (
                  <div className="bg-white p-3 rounded-lg border border-gray-200 text-xs text-gray-500 italic">
                    {language === 'te' ? 'ఈ ప్రాంతం/వర్గానికి సంబంధించి డేటాబేస్‌లో సరిపోలే ఫిర్యాదులేవీ లేవు. సాధారణ సాంకేతిక మార్గదర్శకత్వం అందించబడింది.' : language === 'hi' ? 'डेटाबेस में इस विशिष्ट क्षेत्र/स्थान से मेल खाती कोई सक्रिय नागरिक शिकायत नहीं है। सामान्य तकनीकी मार्गदर्शन प्रदान किया गया है।' : 'No active citizen complaints match this specific sector/location in the database. General technical guidance provided.'}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {activeAnswer.relevantComplaints.map((comp, compIdx) => (
                      <div key={compIdx} className="bg-white p-3.5 rounded-lg border border-gray-200 space-y-1.5 text-xs shadow-2xs">
                        <div className="flex items-center justify-between">
                          <span className="font-mono font-bold text-green-900 bg-green-50 px-2 py-0.5 rounded border border-green-200">
                            {comp.complaintId}
                          </span>
                          <StatusBadge status={comp.status} />
                        </div>
                        <p className="text-gray-700 font-medium line-clamp-2">
                          "{comp.descriptionSnippet}"
                        </p>
                        <div className="flex items-center justify-between text-[11px] text-gray-400 pt-1 border-t border-gray-100">
                          <span className="flex items-center gap-1">
                            <MapPin size={11} className="text-gray-400" /> {comp.location}
                          </span>
                          <span>{formatDate(comp.date)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* SECTION 9: RELEVANT GOVERNMENT SCHEMES */}
              <div className="bg-blue-50/50 rounded-xl p-4 border border-blue-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-blue-950 uppercase tracking-wide">
                    <Building2 size={15} className="text-blue-800" />
                    <span>{language === 'te' ? `9. సిఫార్సు చేసిన ప్రభుత్వ సంక్షేమ పథకాలు (${activeAnswer.relevantSchemes?.length || 0})` : language === 'hi' ? `9. अनुशंसित सरकारी कल्याणकारी योजनाएं (${activeAnswer.relevantSchemes?.length || 0})` : `9. Recommended Government Welfare Schemes (${activeAnswer.relevantSchemes?.length || 0})`}</span>
                  </div>
                  <span className="text-[11px] text-blue-800 font-medium">
                    {language === 'te' ? '36 ధృవీకరించబడిన పథకాలతో సరిపోల్చబడింది' : language === 'hi' ? '36 सत्यापित योजनाओं से मिलान' : 'Matching 36 Verified Schemes'}
                  </span>
                </div>

                {(!activeAnswer.relevantSchemes || activeAnswer.relevantSchemes.length === 0) ? (
                  <div className="bg-white p-3 rounded-lg border border-gray-200 text-xs text-gray-500 italic">
                    {language === 'te' ? 'ఈ విభాగానికి సరిపోలే ప్రభుత్వ సంక్షేమ పథకాలు లేవు.' : language === 'hi' ? 'इस श्रेणी के लिए कोई प्रत्यक्ष कल्याणकारी योजना मेल नहीं खाती।' : 'No direct welfare scheme match for this operational category.'}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {activeAnswer.relevantSchemes.map((sch, schIdx) => (
                      <div key={schIdx} className="bg-white p-3.5 rounded-lg border border-blue-200 space-y-1.5 text-xs shadow-2xs flex flex-col justify-between">
                        <div className="space-y-1">
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-bold text-gray-900 leading-snug">
                              {sch.name}
                            </span>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${
                              sch.schemeType === 'Central' ? 'bg-orange-100 text-orange-800 border border-orange-200' : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                            }`}>
                              {sch.schemeType === 'Central' ? (language === 'te' ? 'కేంద్ర' : language === 'hi' ? 'केंद्रीय' : 'Central') : (language === 'te' ? 'రాష్ట్ర' : language === 'hi' ? 'राज्य' : 'State')}
                            </span>
                          </div>
                          {sch.nameTe && (
                            <p className="text-[11px] text-gray-500">{sch.nameTe}</p>
                          )}
                          <p className="text-gray-600 line-clamp-2 text-[11px]">
                            {sch.keyBenefit}
                          </p>
                        </div>

                        {sch.portalUrl && (
                          <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                            <span className="text-[10px] text-gray-400">{language === 'te' ? 'లక్ష్యం:' : language === 'hi' ? 'लक्ष्य:' : 'Target:'} {sch.targetBeneficiary}</span>
                            <a
                              href={sch.portalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[11px] font-bold text-blue-700 hover:text-blue-900 flex items-center gap-1"
                            >
                              <span>{language === 'te' ? 'అధికారిక పోర్టల్' : language === 'hi' ? 'आधिकारिक पोर्टल' : 'Official Portal'}</span>
                              <ExternalLink size={11} />
                            </a>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* SECTION 10: EXPECTED OUTCOME */}
              <div className="bg-emerald-50/60 border border-emerald-300 rounded-xl p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-950 uppercase tracking-wide">
                  <TrendingUp size={15} className="text-emerald-800 flex-shrink-0" />
                  <span>{language === 'te' ? '10. ఆశించిన ఫలితం & ధృవీకరణ కొలమానం' : language === 'hi' ? '10. अपेक्षित परिणाम और सत्यापन मीट्रिक' : '10. Expected Outcome & Verification Metric'}</span>
                </div>
                <p className="text-xs sm:text-sm text-gray-800 leading-relaxed font-semibold">
                  {activeAnswer.expectedOutcome?.outcome}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs text-gray-700">
                  <div className="p-2 rounded bg-white border border-emerald-200">
                    <span className="font-bold text-emerald-900 block text-[11px]">{language === 'te' ? 'ముఖ్య కొలమానం / KPI:' : language === 'hi' ? 'प्रमुख मीट्रिक / KPI:' : 'Key Metric / KPI:'}</span>
                    <span>{activeAnswer.expectedOutcome?.metrics}</span>
                  </div>
                  <div className="p-2 rounded bg-white border border-emerald-200">
                    <span className="font-bold text-emerald-900 block text-[11px]">{language === 'te' ? 'క్షేత్రస్థాయి ధృవీకరణ:' : language === 'hi' ? 'क्षेत्रीय सत्यापन:' : 'Field Verification:'}</span>
                    <span>{activeAnswer.expectedOutcome?.verification}</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Disclaimer & Action Footer */}
            <div className="pt-4 border-t border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-gray-500">
              <span className="italic">{activeAnswer.disclaimer}</span>
              <button
                onClick={() => {
                  setActiveAnswer(null);
                  setActiveQuestion('');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium self-end sm:self-auto flex items-center gap-1"
              >
                <span>{language === 'te' ? 'మరొక ప్రశ్న అడగండి' : language === 'hi' ? 'दूसरा प्रश्न पूछें' : 'Ask Another Question'}</span>
                <ArrowRight size={13} />
              </button>
            </div>

          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* 5. HISTORICAL COMPLAINT-LEVEL AI DIAGNOSES (PRESERVED VIEW)                */}
      {/* ========================================================================= */}
      <div className="pt-6 border-t border-gray-200 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <Layers size={17} className="text-green-700" />
              <span>{language === 'te' ? 'ఫిర్యాదు-స్థాయి AI క్షేత్ర నిర్ధారణలు' : language === 'hi' ? 'शिकायत-स्तरीय AI क्षेत्रीय निदान' : 'Complaint-Level AI Field Diagnoses'}</span>
            </h2>
            <p className="text-xs text-gray-500">
              {language === 'te' ? 'MongoDB లో నమోదైన ప్రతి ఫిర్యాదుకు విశ్లేషించబడిన మూల కారణాలు మరియు ఇంజనీరింగ్ పరిష్కారాలు.' : language === 'hi' ? 'MongoDB में प्रत्येक शिकायत के लिए पूर्व-संश्लेषित इंजीनियरिंग और मूल-कारण विश्लेषण।' : 'Pre-computed engineering and root-cause analyses synthesized for individual complaints in MongoDB.'}
            </p>
          </div>

          <button
            onClick={() => setShowDiagnoses(!showDiagnoses)}
            className="text-xs font-semibold text-green-800 hover:text-green-900 flex items-center gap-1 self-start sm:self-auto"
          >
            <span>{showDiagnoses ? (language === 'te' ? 'విశ్లేషణలను దాచండి' : language === 'hi' ? 'निदान छिपाएं' : 'Hide Diagnoses') : (language === 'te' ? 'విశ్లేషణలను చూపించండి' : language === 'hi' ? 'निदान दिखाएं' : 'Show Diagnoses')}</span>
            {showDiagnoses ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </div>

        {showDiagnoses && (
          <>
            {/* Search and Category Filter Bar */}
            <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm flex flex-col sm:flex-row gap-3 justify-between items-center">
              {/* Search Input */}
              <div className="relative w-full sm:w-80">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('aiInsightsPage.searchPlaceholder', 'Search problem, location, complaint ID...')}
                  className="w-full text-xs rounded-lg border border-gray-300 pl-8 pr-8 py-2 text-gray-800 focus:ring-2 focus:ring-green-500"
                />
                <Search size={14} className="absolute left-2.5 top-2.5 text-gray-400" />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-2.5 text-gray-400 hover:text-gray-600"
                  >
                    <XCircle size={14} />
                  </button>
                )}
              </div>

              {/* Category Dropdown & Total Count */}
              <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                <span className="text-xs text-gray-500 font-medium whitespace-nowrap">
                  {filteredInsights.length} {filteredInsights.length === 1 ? t('aiInsightsPage.analysisWord', 'Analysis') : t('aiInsightsPage.analysesWord', 'Analyses')}
                </span>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="text-xs rounded-lg border border-gray-300 px-3 py-2 bg-white text-gray-800 focus:ring-2 focus:ring-green-500"
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>
                      {cat === 'All' ? t('common.allCategories', 'All Categories') : (tCategory ? tCategory(cat) : cat)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Insights Grid */}
            {loading ? (
              <div className="py-12 bg-white rounded-2xl border border-gray-100 shadow-sm">
                <LoadingSpinner message={t('aiInsightsPage.synthesizing', 'Synthesizing dynamic AI analyses from citizen complaint descriptions...')} />
              </div>
            ) : filteredInsights.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center text-xs text-gray-400 shadow-sm">
                <div className="text-3xl mb-2">🤖</div>
                <p className="font-semibold text-gray-700 mb-1">
                  {t('aiInsightsPage.noInsights', 'No AI insights match your filter')}
                </p>
                <p className="text-gray-400">
                  {insights.length === 0 
                    ? t('aiInsightsPage.noInsightsEmpty', 'Submit citizen complaints to automatically trigger contextual AI decision support.')
                    : t('aiInsightsPage.noInsightsFilter', 'Try clearing your search query or selecting "All Categories".')}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredInsights.map((item, idx) => (
                  <div
                    key={item._id || idx}
                    className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:border-green-200 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3.5">
                      {/* Header: Sector, Model & Priority Badges */}
                      <div className="flex items-start justify-between gap-3 pb-3 border-b border-gray-100">
                        <div className="flex items-center gap-2.5">
                          <span className="text-2xl">{getCategoryIcon(item.category)}</span>
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="text-base font-bold text-gray-900">
                                {tCategory ? tCategory(item.category) : item.category}
                              </h3>
                              {item.supportingData?.complaintId && (
                                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-green-50 text-green-900 border border-green-200">
                                  {item.supportingData.complaintId}
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-gray-400 flex items-center gap-1 mt-0.5">
                              <Sparkles size={11} className="text-green-600" />
                              {item.aiModel || (item.isAIGenerated ? 'Gemini AI Model' : 'GeoAI Text Analysis Engine')}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 flex-wrap justify-end">
                          <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                            item.priority === 'Critical' ? 'bg-red-100 text-red-700 border border-red-200' :
                            item.priority === 'High' ? 'bg-amber-100 text-amber-700 border border-amber-200' :
                            'bg-green-100 text-green-700 border border-green-200'
                          }`}>
                            {tPriority ? tPriority(item.priority || 'Medium') : (item.priority || 'Medium')} {t('common.priority', 'Priority')}
                          </span>
                          {item.supportingData?.status && (
                            <StatusBadge status={item.supportingData.status} />
                          )}
                        </div>
                      </div>

                      {/* 1. Problem Identified */}
                      <div className="bg-red-50/50 border border-red-100 rounded-xl p-3.5">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-red-950 mb-1">
                          <AlertCircle size={14} className="text-red-600 flex-shrink-0" />
                          <span>{t('aiInsightsPage.problemIdentified', 'Problem Identified')}</span>
                        </div>
                        <p className="text-xs font-semibold text-gray-900 leading-snug">
                          {tProblem ? tProblem(item.problemIdentified || item.pattern) : (item.problemIdentified || item.pattern)}
                        </p>
                      </div>

                      {/* 2. AI Analysis */}
                      <div className="bg-gray-50 rounded-xl p-3.5 border border-gray-100">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-gray-800 mb-1">
                          <Sparkles size={14} className="text-green-700 flex-shrink-0" />
                          <span>{t('aiInsightsPage.aiAnalysis', 'AI Analysis')}</span>
                        </div>
                        <p className="text-xs text-gray-700 leading-relaxed">
                          {tAnalysis ? tAnalysis(item.analysis || item.pattern) : (item.analysis || item.pattern)}
                        </p>
                      </div>

                      {/* 3. Recommended Solution */}
                      <div className="bg-green-50/40 rounded-xl p-3.5 border border-green-100">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-green-950 mb-1">
                          <CheckSquare size={14} className="text-green-700 flex-shrink-0" />
                          <span>{t('aiInsightsPage.recommendedSolution', 'Recommended Solution')}</span>
                        </div>
                        <p className="text-xs text-gray-700 leading-relaxed">
                          {tSolution ? tSolution(item.recommendedSolution || item.recommendation) : (item.recommendedSolution || item.recommendation)}
                        </p>
                      </div>

                      {/* 4. Immediate Field Action */}
                      <div className="bg-amber-50/50 rounded-xl p-3.5 border border-amber-200/80">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-amber-950 mb-1">
                          <Clock size={14} className="text-amber-700 flex-shrink-0" />
                          <span>{t('aiInsightsPage.immediateFieldAction', 'Immediate Field Action')}</span>
                        </div>
                        <p className="text-xs text-amber-900 leading-relaxed font-medium">
                          {tAction ? tAction(item.immediateAction || item.suggestedAction) : (item.immediateAction || item.suggestedAction)}
                        </p>
                      </div>

                      {/* 5. Affected Location */}
                      <div className="p-3 bg-gray-50/70 rounded-xl border border-gray-100 text-xs flex items-start gap-2">
                        <MapPin size={15} className="text-green-700 flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-gray-800">{t('aiInsightsPage.affectedLocation', 'Affected Location:')} </span>
                          <span className="text-gray-700 font-medium">
                            {tLocation ? tLocation(item.affectedLocation || (item.affectedAreas ? item.affectedAreas.join(', ') : 'Andhra Pradesh')) : (item.affectedLocation || (item.affectedAreas ? item.affectedAreas.join(', ') : 'Andhra Pradesh'))}
                          </span>
                        </div>
                      </div>

                      {/* 6. Supporting Complaint Data */}
                      {item.supportingData && (
                        <div className="bg-slate-50/80 rounded-xl p-3.5 border border-slate-200/70 text-xs space-y-1.5">
                          <div className="flex items-center justify-between font-bold text-gray-800">
                            <span className="flex items-center gap-1">
                              <FileText size={13} className="text-gray-500" /> {t('aiInsightsPage.supportingData', 'Supporting Complaint Data')}
                            </span>
                            <span className="font-mono text-[11px] text-green-800">
                              {item.supportingData.complaintId}
                            </span>
                          </div>

                          {item.supportingData.description && (
                            <div className="bg-white p-2.5 rounded-lg border border-gray-200/70 text-[11px] text-gray-700 italic leading-relaxed">
                              "{tComplaintDesc ? tComplaintDesc(item.supportingData.description) : item.supportingData.description}"
                            </div>
                          )}

                          <div className="flex items-center justify-between text-[11px] text-gray-500 pt-1">
                            <span className="flex items-center gap-1">
                              <User size={11} className="text-gray-400" />
                              {item.supportingData.citizenName || t('common.citizen', 'Citizen')}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar size={11} className="text-gray-400" />
                              {formatDate(item.supportingData.date || item.generatedAt)}
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Expandable: Causes & Step-by-Step Resolution */}
                      {(item.possibleCauses?.length > 0 || item.resolutionSteps?.length > 0) && (
                        <div className="pt-1 border-t border-gray-100">
                          <button
                            type="button"
                            onClick={() => toggleCardExpanded(item._id || idx)}
                            className="flex items-center gap-1 text-xs text-green-800 font-semibold hover:underline"
                          >
                            {expandedCardIds[item._id || idx] ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                            {expandedCardIds[item._id || idx]
                              ? t('aiInsightCard.showLess', 'Hide detailed causes & steps')
                              : t('aiInsightCard.showMore', 'View root causes & step-by-step resolution')}
                          </button>

                          {expandedCardIds[item._id || idx] && (
                            <div className="space-y-3 pt-3 border-t border-green-200 mt-2 fade-in">
                              {item.possibleCauses?.length > 0 && (
                                <div>
                                  <p className="text-xs font-bold text-gray-800 mb-1">
                                    {t('aiInsightCard.possibleCauses', 'Possible Causes:')}
                                  </p>
                                  <ul className="space-y-1">
                                    {item.possibleCauses.map((cause, cIdx) => (
                                      <li key={cIdx} className="text-xs text-gray-600 flex gap-2">
                                        <span className="text-green-600 font-bold">•</span>
                                        <span>{tCause ? tCause(cause) : cause}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}

                              {item.resolutionSteps?.length > 0 && (
                                <div>
                                  <p className="text-xs font-bold text-gray-800 mb-1">
                                    {t('aiInsightCard.resolutionSteps', 'Resolution Steps:')}
                                  </p>
                                  <ol className="space-y-1">
                                    {item.resolutionSteps.map((step, sIdx) => (
                                      <li key={sIdx} className="text-xs text-gray-600 flex gap-2">
                                        <span className="text-green-700 font-bold flex-shrink-0">{sIdx + 1}.</span>
                                        <span>{tStep ? tStep(step) : step}</span>
                                      </li>
                                    ))}
                                  </ol>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Footer: Responsible Department & Resolution Estimate */}
                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] flex-wrap gap-2">
                      <span className="flex items-center gap-1.5 font-bold text-green-900">
                        <Building2 size={13} className="text-green-700" />
                        {tDept ? tDept(item.suggestedDepartment) : item.suggestedDepartment}
                      </span>
                      <span className="text-gray-500 font-medium flex items-center gap-1">
                        <Clock size={12} className="text-gray-400" /> {t('aiInsightsPage.estTime', 'Est:')} {tEstTime ? tEstTime(item.estimatedResolution || '24-48 hours') : (item.estimatedResolution || '24-48 hours')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

    </div>
  );
}
