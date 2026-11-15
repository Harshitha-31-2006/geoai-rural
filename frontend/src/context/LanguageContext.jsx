import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import translations from '../data/translations';
import {
  getLocalizedDistrict,
  getLocalizedComplaintDesc,
  getLocalizedProblem,
  getLocalizedAnalysis,
  getLocalizedSolution,
  getLocalizedAction,
  getLocalizedLocation,
  getLocalizedOfficer,
  getLocalizedTeam,
  getLocalizedCause,
  getLocalizedCauses,
  getLocalizedStep,
  getLocalizedSteps,
  getLocalizedEstTime,
  getLocalizedDepartment,
} from '../data/predefinedTranslations';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    return localStorage.getItem('geoai_lang') || 'en';
  });

  const setLanguage = useCallback((newLang) => {
    if (['en', 'te', 'hi'].includes(newLang)) {
      setLanguageState(newLang);
      localStorage.setItem('geoai_lang', newLang);
    }
  }, []);

  const t = useCallback((key, fallback) => {
    if (!key) return '';
    const parts = key.split('.');
    
    // 1. Try current language
    let val = translations[language];
    for (const p of parts) {
      val = val?.[p];
    }
    if (val !== undefined && val !== null) return val;

    // 2. Try English fallback
    let enVal = translations['en'];
    for (const p of parts) {
      enVal = enVal?.[p];
    }
    if (enVal !== undefined && enVal !== null) return enVal;

    // 3. Fallback argument or key
    return fallback !== undefined ? fallback : key;
  }, [language]);

  // Helpers for translating dynamic backend values
  const tPriority = useCallback((priority) => {
    if (!priority) return '';
    return translations[language]?.priority?.[priority] || 
           translations['en']?.priority?.[priority] || 
           priority;
  }, [language]);

  const tCategory = useCallback((category) => {
    if (!category) return '';
    return translations[language]?.categories?.[category] || 
           translations['en']?.categories?.[category] || 
           category;
  }, [language]);

  const tStatus = useCallback((status) => {
    if (!status) return '';
    return translations[language]?.status?.[status] || 
           translations['en']?.status?.[status] || 
           status;
  }, [language]);

  const tDept = useCallback((dept) => {
    if (!dept) return '';
    return translations[language]?.departments?.[dept] || 
           translations['en']?.departments?.[dept] || 
           dept;
  }, [language]);

  const tOcc = useCallback((occ) => {
    if (!occ) return '';
    return translations[language]?.occupations?.[occ] || 
           translations['en']?.occupations?.[occ] || 
           occ;
  }, [language]);

  const tDistrict = useCallback((district) => {
    return getLocalizedDistrict(district, language);
  }, [language]);

  const tComplaintDesc = useCallback((desc) => {
    return getLocalizedComplaintDesc(desc, language);
  }, [language]);

  const tProblem = useCallback((problem) => {
    return getLocalizedProblem(problem, language);
  }, [language]);

  const tAnalysis = useCallback((analysis) => {
    return getLocalizedAnalysis(analysis, language);
  }, [language]);

  const tSolution = useCallback((solution) => {
    return getLocalizedSolution(solution, language);
  }, [language]);

  const tAction = useCallback((action) => {
    return getLocalizedAction(action, language);
  }, [language]);

  const tLocation = useCallback((loc) => {
    return getLocalizedLocation(loc, language);
  }, [language]);

  const tOfficer = useCallback((officer) => {
    return getLocalizedOfficer(officer, language);
  }, [language]);

  const tTeam = useCallback((team) => {
    return getLocalizedTeam(team, language);
  }, [language]);

  const tCause = useCallback((cause) => {
    return getLocalizedCause(cause, language);
  }, [language]);

  const tCauses = useCallback((causes) => {
    return getLocalizedCauses(causes, language);
  }, [language]);

  const tStep = useCallback((step) => {
    return getLocalizedStep(step, language);
  }, [language]);

  const tSteps = useCallback((steps) => {
    return getLocalizedSteps(steps, language);
  }, [language]);

  const tEstTime = useCallback((timeStr) => {
    return getLocalizedEstTime(timeStr, language);
  }, [language]);

  return (
    <LanguageContext.Provider value={{ 
      language, 
      setLanguage, 
      t, 
      tPriority,
      tCategory, 
      tStatus, 
      tDept, 
      tOcc,
      tDistrict,
      tComplaintDesc,
      tProblem,
      tAnalysis,
      tSolution,
      tAction,
      tLocation,
      tOfficer,
      tTeam,
      tCause,
      tCauses,
      tStep,
      tSteps,
      tEstTime,
      languages: ['en', 'te', 'hi'] 
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}

export default LanguageContext;
