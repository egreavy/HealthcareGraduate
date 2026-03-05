import React, { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { 
  ArrowLeft, 
  Info, 
  Plus, 
  ChevronUp, 
  ChevronDown,
  TrendingUp,
  DollarSign,
  Briefcase,
  GraduationCap
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ReferenceLine
} from "recharts";
import { motion } from "motion/react";
import { CAREERS } from "../constants";
import Navbar from "../components/landing/Navbar";
import Footer from "../components/landing/Footer";
import Reveal from "../components/landing/Reveal";

// Reveal component moved to separate file or defined here if not imported
// But it is imported above, so I should remove the local definition if it's redundant
// Wait, I see Reveal is imported from ../components/landing/Reveal
// So I should remove the local definition.

const chartData = [
  { year: '2015', salary: 48500, rn: 68000, ot: 72000, lpn: 44000 },
  { year: '2017', salary: 52000, rn: 71000, ot: 75000, lpn: 46000 },
  { year: '2019', salary: 56000, rn: 74000, ot: 78000, lpn: 48000 },
  { year: '2021', salary: 59000, rn: 77000, ot: 81000, lpn: 50000 },
  { year: '2023', salary: 64000, rn: 81000, ot: 85000, lpn: 54000 },
  { year: '2025', salary: 67500, rn: 84000, ot: 88000, lpn: 57000 },
  { year: '2027', salary: 71000, rn: 88000, ot: 92000, lpn: 60000 },
  { year: '2029', salary: 75000, rn: 92000, ot: 96000, lpn: 64000 },
  { year: '2031', salary: 79000, rn: 96000, ot: 101000, lpn: 68000 },
  { year: '2033', salary: 84000, rn: 101000, ot: 106000, lpn: 72000 },
  { year: '2035', salary: 89000, rn: 106000, ot: 112000, lpn: 77000 },
];

const comparisonOptions = [
  { id: 'rn', name: 'Registered Nurse', color: '#10b981' },
  { id: 'ot', name: 'Occupational Therapist', color: '#f59e0b' },
  { id: 'lpn', name: 'LPN/LVN', color: '#ec4899' },
];

const comparisonCareersData = [
  { id: 'pta', name: 'Physical Therapist Assistant', medianSalary: 64000, programLength: '2 Years', growth: 24, competitivenessTier: 'Moderate', roiPayback: 18 },
  { id: 'rn', name: 'Registered Nurse', medianSalary: 81220, programLength: '2-4 Years', growth: 6, competitivenessTier: 'High', roiPayback: 24 },
  { id: 'lpn', name: 'LPN/LVN', medianSalary: 54620, programLength: '1 Year', growth: 5, competitivenessTier: 'Moderate', roiPayback: 12 },
  { id: 'ota', name: 'Occupational Therapy Asst', medianSalary: 63420, programLength: '2 Years', growth: 23, competitivenessTier: 'Moderate', roiPayback: 19 },
  { id: 'rad-tech', name: 'Radiologic Technologist', medianSalary: 65140, programLength: '2 Years', growth: 6, competitivenessTier: 'High', roiPayback: 22 },
  { id: 'dental-hygienist', name: 'Dental Hygienist', medianSalary: 81400, programLength: '2 Years', growth: 7, competitivenessTier: 'Very High', roiPayback: 15 },
];

const commentary = {
  title: "A Decade of Outperformance.",
  text: "PTA salaries have grown at 2.4x the rate of general healthcare roles since 2015. This is driven by the 'Silver Tsunami'—an aging population requiring more rehabilitation services than the current workforce can supply.",
  tags: ["High Demand", "Low Supply", "Recession Proof"]
};

export default function SalaryReport() {
  const { id } = useParams();
  const career = CAREERS.find(c => c.id === id) || CAREERS[0];
  
  const [selectedComparisons, setSelectedComparisons] = useState<string[]>(['rn']);
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null);

  const toggleComparison = (id: string) => {
    setSelectedComparisons(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : prev.length < 3 ? [...prev, id] : prev
    );
  };

  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const comparisonCareers = useMemo(() => {
    let sorted = [...comparisonCareersData];
    if (sortConfig) {
      sorted.sort((a: any, b: any) => {
        if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
        if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return sorted;
  }, [sortConfig]);

  const SortIndicator = ({ column }: { column: string }) => {
    if (!sortConfig || sortConfig.key !== column) return null;
    return sortConfig.direction === 'asc' ? <ChevronUp size={14} className="inline ml-1" /> : <ChevronDown size={14} className="inline ml-1" />;
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      {/* Header */}
      <header className="px-6 md:px-12 py-8 border-b border-brand-blue/5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to={`/career/${id}`} className="flex items-center gap-2 text-text-light hover:text-navy transition-colors group">
            <ArrowLeft size={20} className="transition-transform group-hover:-translate-x-1" />
            <span className="text-sm font-bold uppercase tracking-widest">Back to Career Report</span>
          </Link>
          <div className="flex items-center gap-4">
            <div className="text-right hidden md:block">
              <div className="text-[10px] font-bold text-text-light uppercase tracking-widest">Current Career</div>
              <div className="text-sm font-extrabold text-navy">{career.name}</div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-brand-blue/5 flex items-center justify-center text-brand-blue">
              <DollarSign size={20} />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-6 md:px-12 py-20 bg-bg-main">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-blue/10 text-brand-blue text-[10px] font-bold uppercase tracking-wider rounded-full mb-6">
              <TrendingUp size={12} />
              Financial Intelligence
            </div>
            <h1 className="text-[40px] md:text-[64px] font-extrabold text-navy tracking-tight leading-[1.05] mb-6 max-w-4xl">
              {career.name} <span className="text-brand-blue">Salary & ROI Analysis.</span>
            </h1>
            <p className="text-xl text-text-mid max-w-2xl leading-relaxed">
              Comprehensive breakdown of earning potential, historical growth, and how this pathway compares to other healthcare roles.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            {[
              { label: "Median Salary", value: `$${career.medianSalary.toLocaleString()}`, icon: <DollarSign className="text-brand-teal" />, sub: "National Average" },
              { label: "10-Year Growth", value: "+24%", icon: <TrendingUp className="text-brand-blue" />, sub: "Projected 2023-2033" },
              { label: "ROI Payback", value: "18 Months", icon: <Briefcase className="text-brand-purple" />, sub: "Avg. Tuition Recovery" }
            ].map((stat, i) => (
              <Reveal key={i} delay={(i * 0.1).toString()}>
                <div className="bg-white p-8 rounded-[32px] border border-brand-blue/5 shadow-sm">
                  <div className="w-12 h-12 rounded-2xl bg-bg-main flex items-center justify-center mb-6">
                    {stat.icon}
                  </div>
                  <div className="text-[10px] font-bold text-text-light uppercase tracking-widest mb-1">{stat.label}</div>
                  <div className="text-3xl font-extrabold text-navy mb-1">{stat.value}</div>
                  <div className="text-xs text-text-mid font-medium">{stat.sub}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Salary Intelligence Chart */}
      <section className="px-6 md:px-12 py-24 bg-white">
        <div className="max-w-7xl mx-auto w-full">
          <Reveal>
            <div className="bg-white border border-brand-blue/10 rounded-3xl p-8 shadow-[0_10px_40px_rgba(15,45,74,0.05)]">
              <div className="flex flex-col lg:flex-row gap-12">
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
                    <div>
                      <h3 className="text-2xl font-extrabold text-navy mb-1">Earning Trajectory</h3>
                      <p className="text-sm text-text-mid">Historical growth trends and 10-year projections.</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <select className="bg-sky border border-brand-blue/10 rounded-xl px-4 py-2 text-sm font-bold text-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20">
                        <option>National Average</option>
                        <option>Texas</option>
                        <option>California</option>
                      </select>
                    </div>
                  </div>

                  <div className="h-[400px] w-full mb-10">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData}>
                        <defs>
                          <linearGradient id="colorSalary" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#2a7abf" stopOpacity={0.15}/>
                            <stop offset="95%" stopColor="#2a7abf" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis 
                          dataKey="year" 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fontSize: 10, fill: '#7a95aa', fontWeight: 600 }} 
                          interval={1}
                        />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#7a95aa', fontWeight: 600 }} tickFormatter={(v) => `$${v/1000}k`} />
                        <Tooltip 
                          contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 50px rgba(15,45,74,0.15)', padding: '12px' }}
                          itemStyle={{ fontWeight: 700, color: '#0f2d4a' }}
                          labelStyle={{ fontWeight: 600, color: '#7a95aa', marginBottom: '4px' }}
                          formatter={(value: number, name: string) => {
                            const option = comparisonOptions.find(o => o.id === name);
                            return [`$${value.toLocaleString()}`, option ? option.name : 'Median Salary'];
                          }}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="salary" 
                          stroke="#2a7abf" 
                          strokeWidth={4} 
                          fillOpacity={1} 
                          fill="url(#colorSalary)" 
                        />
                        <ReferenceLine x="2025" stroke="#7a95aa" strokeDasharray="3 3" label={{ position: 'top', value: 'Forecast Start', fill: '#7a95aa', fontSize: 10, fontWeight: 700 }} />
                        {selectedComparisons.map(id => {
                          const option = comparisonOptions.find(o => o.id === id);
                          return (
                            <Area 
                              key={id} 
                              type="monotone" 
                              dataKey={id} 
                              stroke={option?.color} 
                              strokeWidth={2} 
                              strokeDasharray="5 5"
                              fill="transparent"
                            />
                          );
                        })}
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>

                  <div>
                    <div className="text-[10px] font-bold text-text-light uppercase tracking-widest mb-4">Compare with other roles (Max 3)</div>
                    <div className="flex flex-wrap gap-2">
                      {comparisonOptions.map(option => {
                        const isSelected = selectedComparisons.includes(option.id);
                        return (
                          <button
                            key={option.id}
                            onClick={() => toggleComparison(option.id)}
                            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                              isSelected 
                                ? 'bg-navy text-white border-navy shadow-md' 
                                : 'bg-white text-text-mid border-brand-blue/10 hover:border-brand-blue/30'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: option.color }} />
                              {option.name}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Commentary Panel */}
                <div className="lg:w-80 shrink-0">
                  <div className="bg-bg-main rounded-3xl p-8 h-full border border-brand-blue/5">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-blue/10 text-brand-blue text-[10px] font-bold uppercase tracking-wider rounded-full mb-6">
                      <Info size={12} />
                      Expert Commentary
                    </div>
                    
                    <h4 className="text-xl font-extrabold text-navy mb-4 leading-tight">
                      {commentary.title}
                    </h4>
                    
                    <p className="text-sm text-text-mid leading-relaxed mb-8">
                      {commentary.text}
                    </p>

                    <div className="space-y-4">
                      <div className="text-[10px] font-bold text-text-light uppercase tracking-widest">Market Signals</div>
                      <div className="flex flex-wrap gap-2">
                        {commentary.tags.map((tag, i) => (
                          <span key={i} className="px-3 py-1.5 bg-white border border-brand-blue/10 rounded-lg text-[10px] font-bold text-navy shadow-sm">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-12 pt-8 border-t border-brand-blue/5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-linear-to-br from-brand-blue to-brand-teal flex items-center justify-center text-white font-bold text-xs">
                          AI
                        </div>
                        <div>
                          <div className="text-xs font-bold text-navy">Intelligence Engine</div>
                          <div className="text-[10px] text-text-light">Real-time analysis active</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="px-6 md:px-12 py-24 bg-bg-main">
        <div className="max-w-7xl mx-auto w-full">
          <Reveal className="text-center mb-16">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[1.5px] uppercase text-brand-purple mb-3.5">
              <div className="w-[18px] h-0.5 bg-brand-purple rounded-sm" />
              Market Context
            </div>
            <h2 className="text-[36px] md:text-[48px] font-extrabold text-navy tracking-tight leading-[1.1] mb-6">
              Compare {career.id.toUpperCase()} to Other Roles.
            </h2>
            <p className="text-lg text-text-mid max-w-2xl mx-auto">
              Benchmark {career.name} against similar healthcare pathways to find the best ROI for your career goals.
            </p>
          </Reveal>

          <Reveal>
            <div className="bg-white border border-brand-purple/10 rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(107,72,200,0.08)]">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-purple-soft/30 text-[11px] font-bold text-brand-purple uppercase tracking-widest">
                      <th className="px-8 py-6 cursor-pointer hover:bg-purple-soft/50 transition-colors" onClick={() => handleSort('name')}>Career <SortIndicator column="name" /></th>
                      <th className="px-8 py-6 cursor-pointer hover:bg-purple-soft/50 transition-colors" onClick={() => handleSort('medianSalary')}>Median Salary <SortIndicator column="medianSalary" /></th>
                      <th className="px-8 py-6 cursor-pointer hover:bg-purple-soft/50 transition-colors" onClick={() => handleSort('programLength')}>Program Length <SortIndicator column="programLength" /></th>
                      <th className="px-8 py-6 cursor-pointer hover:bg-purple-soft/50 transition-colors" onClick={() => handleSort('growth')}>Growth <SortIndicator column="growth" /></th>
                      <th className="px-8 py-6 cursor-pointer hover:bg-purple-soft/50 transition-colors" onClick={() => handleSort('competitivenessTier')}>Competitiveness <SortIndicator column="competitivenessTier" /></th>
                      <th className="px-8 py-6 cursor-pointer hover:bg-purple-soft/50 transition-colors" onClick={() => handleSort('roiPayback')}>ROI Months <SortIndicator column="roiPayback" /></th>
                      <th className="px-8 py-6 text-right">
                        <Plus size={14} className="opacity-40 ml-auto" />
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-purple/5">
                    {comparisonCareers.map((c) => (
                      <tr key={c.id} className={`hover:bg-purple-soft/10 transition-colors group ${c.id === career.id ? 'bg-brand-blue/5' : ''}`}>
                        <td className="px-8 py-6">
                          <div className="font-bold text-navy flex items-center gap-2">
                            {c.name}
                            {c.id === career.id && <span className="text-[9px] bg-brand-blue text-white px-1.5 py-0.5 rounded-full uppercase tracking-tighter">Current</span>}
                          </div>
                        </td>
                        <td className="px-8 py-6 text-navy font-extrabold">${c.medianSalary.toLocaleString()}</td>
                        <td className="px-8 py-6 text-text-mid font-semibold">{c.programLength}</td>
                        <td className="px-8 py-6 text-brand-teal font-bold">+{c.growth}%</td>
                        <td className="px-8 py-6">
                          <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                            c.competitivenessTier === 'High' ? 'bg-red-50 text-red-600' : 
                            c.competitivenessTier === 'Moderate' ? 'bg-amber/10 text-amber' : 'bg-emerald-50 text-emerald-600'
                          }`}>
                            {c.competitivenessTier}
                          </span>
                        </td>
                        <td className="px-8 py-6 text-navy font-extrabold">{c.roiPayback} mo</td>
                        <td className="px-8 py-6 text-right">
                          <button className="text-brand-purple hover:text-brand-blue transition-colors p-2 rounded-lg hover:bg-white shadow-sm border border-transparent hover:border-brand-purple/10">
                            <Plus size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
