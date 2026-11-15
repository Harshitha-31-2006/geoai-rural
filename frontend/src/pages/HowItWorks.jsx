import React, { useEffect } from 'react';
import { 
  UserPlus, 
  Send, 
  Database, 
  Compass, 
  LayoutDashboard, 
  MapPin, 
  Sparkles, 
  ClipboardCheck, 
  CheckCircle2, 
  BarChart2,
  ArrowDown
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function HowItWorks() {
  const { t } = useLanguage();

  useEffect(() => {
    document.title = "How It Works | GeoAI Rural Governance Platform";
    window.scrollTo(0, 0);
  }, []);

  const stepIcons = [UserPlus, Send, Database, Compass, LayoutDashboard, MapPin, Sparkles, ClipboardCheck, CheckCircle2, BarChart2];
  const steps = (t('howItWorks.steps') || []).map((s, i) => ({ ...s, step: i + 1, icon: stepIcons[i] }));

  return (
    <div className="bg-white py-12 lg:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-green-800 bg-green-100 px-3 py-1 rounded-full">
            {t('howItWorks.tag', 'End-to-End Workflow')}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-green-950 mt-3">
            {t('howItWorks.title', 'How GeoAI Rural Works')}
          </h1>
          <p className="text-sm text-gray-600 mt-3 leading-relaxed">
            {t('howItWorks.subtitle', 'A step-by-step visual walkthrough demonstrating how an Andhra Pradesh rural grievance transitions from citizen submission to geocoded AI resolution.')}
          </p>
        </div>

        {/* Timeline Flow */}
        <div className="relative border-l-2 border-green-200 ml-4 sm:ml-8 space-y-10 pl-6 sm:pl-10">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="relative group">
                {/* Step Circle Indicator */}
                <div className="absolute -left-[35px] sm:-left-[51px] top-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white border-2 border-green-700 text-green-800 flex items-center justify-center font-bold text-xs sm:text-sm shadow-sm group-hover:bg-green-700 group-hover:text-white transition-colors">
                  {item.step}
                </div>

                {/* Step Content Card */}
                <div className="bg-white rounded-xl p-5 sm:p-6 border border-gray-100 shadow-sm hover:border-green-300 hover:shadow-md transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-green-50 text-green-700">
                        <Icon size={16} />
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-gray-900">
                        {item.title}
                      </h3>
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700">
                      {item.actor}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mt-2">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to action at end of timeline */}
        <div className="mt-16 bg-green-50 border border-green-200 rounded-2xl p-8 text-center space-y-4">
          <h3 className="text-lg sm:text-xl font-bold text-green-950">
            {t('howItWorks.ctaTitle', 'Participate in the Governance Lifecycle')}
          </h3>
          <p className="text-xs sm:text-sm text-gray-600 max-w-lg mx-auto">
            {t('howItWorks.ctaDesc', 'Experience this seamless digital workflow today. Submit a problem as a citizen or evaluate administrative monitoring as an authorized government officer.')}
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <Link to="/register" className="px-5 py-2.5 rounded-lg bg-green-800 hover:bg-green-900 text-white text-xs font-bold transition-colors">
              {t('howItWorks.ctaGetStarted', 'Get Started')}
            </Link>
            <Link to="/login" className="px-5 py-2.5 rounded-lg border border-green-700 text-green-800 text-xs font-semibold hover:bg-green-100/50 transition-colors">
              {t('howItWorks.ctaAccessPortal', 'Access Portal')}
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
