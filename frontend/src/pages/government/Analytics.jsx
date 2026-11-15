import React, { useState, useEffect, useMemo } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  PieChart as PieIcon, 
  FileText, 
  Download, 
  Filter, 
  Calendar,
  RotateCcw,
  Printer
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Legend, 
  AreaChart, 
  Area 
} from 'recharts';
import StatCard from '../../components/StatCard';
import ChartCard from '../../components/ChartCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import analyticsService from '../../services/analyticsService';
import dashboardService from '../../services/dashboardService';
import { apDistricts } from '../../data/apDistricts';
import { useLanguage } from '../../context/LanguageContext';

const GREEN_COLOR = '#2d7d2d';
const BLUE_COLOR = '#3b82f6';
const AMBER_COLOR = '#f59e0b';

export default function Analytics() {
  const { t, tCategory, tDistrict } = useLanguage();
  const [loading, setLoading] = useState(true);
  
  // High-level counts
  const [counts, setCounts] = useState({ total: 0, pending: 0, inProgress: 0, resolved: 0 });
  
  // Analytics data
  const [categoryData, setCategoryData] = useState([]);
  const [districtData, setDistrictData] = useState([]);
  const [trendData, setTrendData] = useState([]);

  // Filters
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [monthsRange, setMonthsRange] = useState('12');

  const localizedCategoryData = useMemo(() => {
    return categoryData.map(item => ({
      ...item,
      categoryLabel: tCategory ? tCategory(item.category) : item.category
    }));
  }, [categoryData, tCategory]);

  useEffect(() => {
    document.title = "Analytics & Reports | GeoAI Rural Governance";
    loadAllAnalytics();
  }, [selectedDistrict, monthsRange]);

  const loadAllAnalytics = async () => {
    try {
      setLoading(true);
      const [dashRes, catRes, distRes, trendRes] = await Promise.all([
        dashboardService.getGovernment(),
        analyticsService.getCategories({ district: selectedDistrict || undefined }),
        analyticsService.getDistricts({}),
        analyticsService.getTrends({ months: monthsRange })
      ]);

      if (dashRes.data?.success && dashRes.data?.stats) {
        setCounts(dashRes.data.stats);
      }
      if (catRes.data?.success) {
        setCategoryData(catRes.data.data || []);
      }
      if (distRes.data?.success) {
        setDistrictData(distRes.data.data || []);
      }
      if (trendRes.data?.success) {
        setTrendData(trendRes.data.data || []);
      }
    } catch (err) {
      console.error("Failed to load analytics:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleExportPrint = () => {
    window.print();
  };

  const handleExportJSON = () => {
    const report = {
      generatedAt: new Date().toISOString(),
      state: 'Andhra Pradesh',
      summary: counts,
      categories: categoryData,
      districts: districtData,
      trends: trendData
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(report, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `GeoAI_AP_Governance_Report_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto print:p-0">
      
      {/* Header and Export Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-green-800 bg-green-100 px-2.5 py-0.5 rounded-full">
            {t('analytics.tag')}
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">
            {t('analytics.title')}
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            {t('analytics.subtitle')}
          </p>
        </div>

        <div className="flex items-center gap-2 print:hidden">
          <button
            type="button"
            onClick={handleExportJSON}
            className="px-3.5 py-2 rounded-xl bg-white border border-gray-200 text-gray-700 text-xs font-semibold hover:bg-gray-50 shadow-xs flex items-center gap-1.5"
          >
            <Download size={14} /> {t('analytics.exportJSON')}
          </button>
          <button
            type="button"
            onClick={handleExportPrint}
            className="px-4 py-2 rounded-xl bg-green-800 hover:bg-green-900 text-white text-xs font-semibold shadow-xs flex items-center gap-1.5"
          >
            <Printer size={14} /> {t('analytics.printReport')}
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div className="flex flex-wrap items-center gap-3">
          <div className="w-56">
            <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">{t('analytics.filterByDistrict')}</label>
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="w-full text-xs rounded-lg border border-gray-300 px-3 py-1.5 bg-white text-gray-800 focus:ring-2 focus:ring-green-500"
            >
              <option value="">{t('analytics.all26Districts')}</option>
              {apDistricts.map(d => (
                <option key={d.name} value={d.name}>{tDistrict ? tDistrict(d.name) : d.name}</option>
              ))}
            </select>
          </div>

          <div className="w-44">
            <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">{t('analytics.trendHorizon')}</label>
            <select
              value={monthsRange}
              onChange={(e) => setMonthsRange(e.target.value)}
              className="w-full text-xs rounded-lg border border-gray-300 px-3 py-1.5 bg-white text-gray-800 focus:ring-2 focus:ring-green-500"
            >
              <option value="6">{t('analytics.past6Months')}</option>
              <option value="12">{t('analytics.past12Months')}</option>
              <option value="24">{t('analytics.past24Months')}</option>
            </select>
          </div>
        </div>

        {selectedDistrict && (
          <button
            onClick={() => setSelectedDistrict('')}
            className="text-xs text-green-800 font-medium hover:underline flex items-center gap-1"
          >
            <RotateCcw size={12} /> {t('analytics.clearFilter')}
          </button>
        )}
      </div>

      {/* Section 1: Summary Counts */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard title={t('analytics.totalGrievances')} value={counts.total} color="blue" loading={loading} />
        <StatCard title={t('analytics.pendingReview')} value={counts.pending} color="amber" loading={loading} />
        <StatCard title={t('analytics.inProgress')} value={counts.inProgress} color="blue" loading={loading} />
        <StatCard title={t('analytics.successfullyResolved')} value={counts.resolved} color="green" loading={loading} />
      </div>

      {/* Section 2 & 3: Category & District Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Category Breakdown */}
        <ChartCard
          title={t('analytics.complaintsByCategory')}
          subtitle={selectedDistrict ? `${t('analytics.showingFor')} ${selectedDistrict}` : t('analytics.acrossAllDistricts')}
          loading={loading}
        >
          {categoryData.length === 0 ? (
            <div className="h-64 flex items-center justify-center text-xs text-gray-400">
              {t('analytics.noCategoryData')}
            </div>
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={localizedCategoryData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                  <XAxis dataKey="categoryLabel" angle={-25} textAnchor="end" tick={{ fontSize: 9 }} interval={0} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 10 }} />
                  <Tooltip contentStyle={{ borderRadius: '8px', fontSize: '11px' }} />
                  <Bar dataKey="count" fill="#2d7d2d" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </ChartCard>

        {/* District Breakdown */}
        <ChartCard
          title={t('analytics.topDistricts')}
          subtitle={t('analytics.topDistrictsSub')}
          loading={loading}
        >
          {districtData.length === 0 ? (
            <div className="h-64 flex items-center justify-center text-xs text-gray-400">
              {t('analytics.noDistrictData')}
            </div>
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={districtData.slice(0, 8)} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                  <XAxis dataKey="district" angle={-25} textAnchor="end" tick={{ fontSize: 9 }} interval={0} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 10 }} />
                  <Tooltip contentStyle={{ borderRadius: '8px', fontSize: '11px' }} />
                  <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </ChartCard>

      </div>

      {/* Section 4: Monthly Trend Timeline */}
      <ChartCard
        title={t('analytics.monthlyTrendsTitle')}
        subtitle={t('analytics.monthlyTrendsSub')}
        loading={loading}
      >
        {trendData.length === 0 ? (
          <div className="h-72 flex items-center justify-center text-xs text-gray-400">
            {t('analytics.noTrendData')}
          </div>
        ) : (
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 10, right: 20, left: -20, bottom: 10 }}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stop-color="#3b82f6" stop-opacity={0.3}/>
                    <stop offset="95%" stop-color="#3b82f6" stop-opacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stop-color="#2d7d2d" stop-opacity={0.3}/>
                    <stop offset="95%" stop-color="#2d7d2d" stop-opacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 10 }} />
                <Tooltip contentStyle={{ borderRadius: '8px', fontSize: '11px' }} />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Area type="monotone" dataKey="total" name={t('analytics.totalFiled')} stroke="#3b82f6" fillOpacity={1} fill="url(#colorTotal)" />
                <Area type="monotone" dataKey="resolved" name={t('analytics.resolvedTickets')} stroke="#2d7d2d" fillOpacity={1} fill="url(#colorResolved)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </ChartCard>

    </div>
  );
}
