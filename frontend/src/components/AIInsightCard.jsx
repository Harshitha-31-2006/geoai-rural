import React, { useState } from 'react';
import { 
  Bot, 
  ChevronDown, 
  ChevronUp, 
  AlertCircle, 
  Clock, 
  Building2, 
  CheckSquare, 
  Sparkles, 
  MapPin, 
  Zap 
} from 'lucide-react';
import LoadingSpinner from './LoadingSpinner';
import { useLanguage } from '../context/LanguageContext';

export default function AIInsightCard({ insight, loading }) {
  const [expanded, setExpanded] = useState(false);
  const { t, tDept, tPriority, tProblem, tAnalysis, tSolution, tAction, tLocation, tCause, tStep, tEstTime } = useLanguage();

  if (loading) return (
    <div className="bg-green-50 border border-green-200 rounded-xl p-5">
      <LoadingSpinner message={t('common.loading', 'Generating dynamic AI insight...')} />
    </div>
  );

  if (!insight) return null;

  const rawProblem = insight.problemIdentified || 'Civic infrastructure grievance';
  const problem = tProblem ? tProblem(rawProblem) : rawProblem;

  const rawAnalysis = insight.analysis || insight.problemSummary;
  const analysis = tAnalysis ? tAnalysis(rawAnalysis) : rawAnalysis;

  const rawSolution = insight.recommendedSolution || insight.recommendedAction;
  const solution = tSolution ? tSolution(rawSolution) : rawSolution;

  const rawAction = insight.immediateAction || insight.suggestedAction;
  const action = tAction ? tAction(rawAction) : rawAction;

  const location = tLocation ? tLocation(insight.affectedLocation) : insight.affectedLocation;

  return (
    <div className="bg-green-50/70 border border-green-200 rounded-xl p-5 space-y-3.5">
      {/* AI badge & Priority */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-green-800 rounded-lg flex items-center justify-center shadow-xs">
            <Bot size={15} className="text-white" />
          </div>
          <div>
            <span className="text-xs font-bold text-green-900 flex items-center gap-1">
              <Sparkles size={12} className="text-green-700" />
              {t('aiInsightCard.badgeTitle', 'AI Decision Support')}
            </span>
            <p className="text-[11px] text-green-700">
              {insight.isAIGenerated 
                ? t('aiInsightCard.poweredByGemini', 'Powered by Gemini AI') 
                : (insight.aiModel || 'Intelligent Text Analysis Engine')}
            </p>
          </div>
        </div>
        <div>
          {insight.priority && (
            <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
              insight.priority === 'Critical' ? 'bg-red-100 text-red-700 border border-red-200' :
              insight.priority === 'High' ? 'bg-amber-100 text-amber-700 border border-amber-200' :
              'bg-green-100 text-green-700 border border-green-200'
            }`}>
              {tPriority ? tPriority(insight.priority) : insight.priority} {t('common.priority', 'Priority')}
            </span>
          )}
        </div>
      </div>

      {/* 1. Problem Identified */}
      <div className="bg-red-50/60 border border-red-100 rounded-lg p-3">
        <div className="flex items-center gap-1.5 text-xs font-bold text-red-900 mb-0.5">
          <AlertCircle size={13} className="text-red-600 flex-shrink-0" />
          <span>{t('aiInsightsPage.problemIdentified', 'Problem Identified')}:</span>
        </div>
        <p className="text-xs font-semibold text-gray-900 leading-snug">{problem}</p>
      </div>

      {/* 2. AI Analysis */}
      <div className="bg-white rounded-lg p-3 border border-green-100">
        <div className="flex items-center gap-1.5 text-xs font-bold text-gray-800 mb-1">
          <Sparkles size={13} className="text-green-700 flex-shrink-0" />
          <span>{t('aiInsightsPage.aiAnalysis', 'AI Analysis')}:</span>
        </div>
        <p className="text-xs text-gray-700 leading-relaxed">{analysis}</p>
      </div>

      {/* 3. Recommended Solution */}
      {solution && (
        <div className="bg-white rounded-lg p-3 border border-green-100">
          <div className="flex items-center gap-1.5 text-xs font-bold text-green-950 mb-1">
            <CheckSquare size={13} className="text-green-700 flex-shrink-0" />
            <span>{t('aiInsightsPage.recommendedSolution', 'Recommended Solution')}:</span>
          </div>
          <p className="text-xs text-gray-700 leading-relaxed">{solution}</p>
        </div>
      )}

      {/* 4. Immediate Field Action */}
      {action && (
        <div className="bg-amber-50/60 border border-amber-200/80 rounded-lg p-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-950 mb-1">
            <Clock size={13} className="text-amber-700 flex-shrink-0" />
            <span>{t('aiInsightsPage.immediateFieldAction', 'Immediate Field Action')}:</span>
          </div>
          <p className="text-xs text-amber-900 font-medium leading-relaxed">{action}</p>
        </div>
      )}

      {/* 5. Affected Location */}
      {location && (
        <div className="flex items-start gap-1.5 text-xs text-gray-600 px-1">
          <MapPin size={13} className="text-green-700 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-gray-700">{t('aiInsightsPage.affectedLocation', 'Affected Location:')} </span>
            <span className="text-gray-800">{location}</span>
          </div>
        </div>
      )}

      {/* Department & Resolution Time */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-600 pt-1">
        {insight.suggestedDepartment && (
          <div className="flex items-center gap-1.5">
            <Building2 size={13} className="text-green-700 flex-shrink-0" />
            <p className="truncate">
              <span className="font-semibold text-gray-700">{t('aiInsightCard.department', 'Dept:')} </span>
              {tDept ? tDept(insight.suggestedDepartment) : insight.suggestedDepartment}
            </p>
          </div>
        )}
        {(insight.estimatedResolution || insight.estimatedTime) && (
          <div className="flex items-center gap-1.5">
            <Clock size={13} className="text-green-700 flex-shrink-0" />
            <p>
              <span className="font-semibold text-gray-700">{t('aiInsightCard.estResolution', 'Est. Time:')} </span>
              {tEstTime ? tEstTime(insight.estimatedResolution || insight.estimatedTime) : (insight.estimatedResolution || insight.estimatedTime)}
            </p>
          </div>
        )}
      </div>

      {/* Expandable: Causes & Step-by-Step Resolution */}
      {(insight.possibleCauses?.length > 0 || insight.resolutionSteps?.length > 0) && (
        <>
          <button
            onClick={() => setExpanded((e) => !e)}
            className="flex items-center gap-1 text-xs text-green-800 font-semibold hover:underline pt-1"
          >
            {expanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            {expanded 
              ? t('aiInsightCard.showLess', 'Hide detailed causes & steps') 
              : t('aiInsightCard.showMore', 'View root causes & step-by-step resolution')}
          </button>

          {expanded && (
            <div className="space-y-3 pt-1 border-t border-green-200 fade-in">
              {insight.possibleCauses?.length > 0 && (
                <div>
                  <p className="text-xs font-bold text-gray-800 mb-1">
                    {t('aiInsightCard.possibleCauses', 'Possible Causes:')}
                  </p>
                  <ul className="space-y-1">
                    {insight.possibleCauses.map((cause, i) => (
                      <li key={i} className="text-xs text-gray-600 flex gap-2">
                        <span className="text-green-600 font-bold">•</span>
                        <span>{tCause ? tCause(cause) : cause}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {insight.resolutionSteps?.length > 0 && (
                <div>
                  <p className="text-xs font-bold text-gray-800 mb-1">
                    {t('aiInsightCard.resolutionSteps', 'Resolution Steps:')}
                  </p>
                  <ol className="space-y-1">
                    {insight.resolutionSteps.map((step, i) => (
                      <li key={i} className="text-xs text-gray-600 flex gap-2">
                        <span className="text-green-700 font-bold flex-shrink-0">{i + 1}.</span>
                        <span>{tStep ? tStep(step) : step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* Advisory Note */}
      <div className="pt-2 border-t border-green-200">
        <div className="flex items-start gap-1.5">
          <AlertCircle size={11} className="text-green-700 flex-shrink-0 mt-0.5" />
          <p className="text-[11px] text-green-800 italic">
            {t('aiInsightCard.disclaimer', 'These are AI-generated decision recommendations to assist Andhra Pradesh administrative teams. They are advisory in nature.')}
          </p>
        </div>
      </div>
    </div>
  );
}
