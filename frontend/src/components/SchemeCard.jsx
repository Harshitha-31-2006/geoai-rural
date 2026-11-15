import React from 'react';
import { 
  Building2, 
  MapPin, 
  ShieldCheck, 
  ArrowRight, 
  ExternalLink, 
  Gift 
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getLocalizedScheme } from '../data/schemeTranslations';

export default function SchemeCard({ scheme, onSelectScheme }) {
  const { language, tCategory } = useLanguage();

  const localized = getLocalizedScheme(scheme, language);
  const isCentral = scheme.schemeType === 'Central';

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden group">
      <div className="p-5 sm:p-6 flex-1">
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
          <div className="flex items-center gap-1.5 flex-wrap">
            {/* Scheme Type Badge */}
            <span
              className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                isCentral
                  ? 'bg-blue-50 text-blue-800 border-blue-200'
                  : 'bg-emerald-50 text-emerald-800 border-emerald-200'
              }`}
            >
              {isCentral ? <Building2 size={11} /> : <MapPin size={11} />}
              {isCentral 
                ? (language === 'te' ? 'కేంద్ర పథకం' : language === 'hi' ? 'केंद्रीय योजना' : 'Central Scheme')
                : (language === 'te' ? 'రాష్ట్ర పథకం' : language === 'hi' ? 'राज्य योजना' : 'AP State Scheme')
              }
            </span>

            {/* Category Badge */}
            <span className="text-[11px] font-medium px-2 py-0.5 bg-gray-100 text-gray-700 rounded-full border border-gray-200">
              {tCategory ? tCategory(scheme.category) : localized.displayCategory}
            </span>
          </div>

          {/* Verification Badge */}
          <span className="inline-flex items-center gap-1 text-[10px] text-green-700 font-medium bg-green-50 px-2 py-0.5 rounded-full">
            <ShieldCheck size={11} /> {language === 'te' ? 'ధృవీకరించబడింది' : language === 'hi' ? 'सत्यापित' : 'Verified'}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-bold text-gray-900 text-base leading-snug mb-2 group-hover:text-green-800 transition-colors">
          {localized.displayName}
        </h3>

        {/* Short Description */}
        <p className="text-xs text-gray-600 leading-relaxed mb-4 line-clamp-3">
          {localized.displayDescription}
        </p>

        {/* Highlighted Benefit Box */}
        {localized.displayBenefits && (
          <div className="bg-gradient-to-r from-green-50 to-emerald-50/50 rounded-xl p-3 border border-green-100 mb-4">
            <div className="flex items-start gap-2">
              <Gift size={14} className="text-green-700 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-green-800 mb-0.5">
                  {language === 'te' ? 'ముఖ్య ప్రయోజనం' : language === 'hi' ? 'प्रमुख लाभ' : 'Key Benefit'}
                </p>
                <p className="text-xs text-green-900 font-medium leading-relaxed line-clamp-2">
                  {localized.displayBenefits}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Card Footer */}
      <div className="px-5 sm:px-6 py-3.5 bg-gray-50/80 border-t border-gray-100 flex items-center justify-between gap-3">
        {scheme.officialSource ? (
          <a
            href={scheme.officialSource}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-gray-500 hover:text-green-800 transition-colors"
          >
            <ExternalLink size={12} />
            <span>{language === 'te' ? 'అధికారిక పోర్టల్' : language === 'hi' ? 'आधिकारिक पोर्टल' : 'Official Portal'}</span>
          </a>
        ) : (
          <span className="text-[11px] text-gray-400">
            {language === 'te' ? 'ప్రభుత్వ పోర్టల్' : language === 'hi' ? 'सरकारी पोर्टल' : 'Govt Portal'}
          </span>
        )}

        <button
          type="button"
          onClick={() => onSelectScheme(scheme)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-green-800 hover:bg-green-900 rounded-lg shadow-sm transition-all"
        >
          <span>{language === 'te' ? 'వివరాలు & అర్హత' : language === 'hi' ? 'विवरण और पात्रता' : 'View Details & Eligibility'}</span>
          <ArrowRight size={13} />
        </button>
      </div>
    </div>
  );
}
