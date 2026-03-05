import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';
import { 
  MapPin, Clock, Award, ChevronRight, 
  Search, Filter, Star, Info, ExternalLink,
  Calculator, Calendar, CheckCircle2,
  DollarSign, TrendingUp, BookOpen
} from 'lucide-react';
import { TEXAS_PTA_PROGRAMS } from '../constants';
import Navbar from '../components/landing/Navbar';
import Footer from '../components/landing/Footer';
import Reveal from '../components/landing/Reveal';
import { motion } from 'motion/react';

const DALLAS_SALARY_TREND = [
  { year: '2022', salary: 64500 },
  { year: '2023', salary: 66800 },
  { year: '2024', salary: 68900 },
  { year: '2025', salary: 71200 },
];

export default function CityComparison() {
  const { city } = useParams();
  const cityName = city ? city.charAt(0).toUpperCase() + city.slice(1) : 'Dallas';

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />
      
      {/* City Hero Section */}
      <section className="relative pt-[140px] pb-20 px-6 md:px-12 overflow-hidden bg-white">
        {/* Background Gradients */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_30%,rgba(107,72,200,0.08)_0%,transparent_70%),radial-gradient(ellipse_40%_60%_at_90%_80%,rgba(42,122,191,0.07)_0%,transparent_60%)]" />
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 text-[11px] font-bold text-brand-purple uppercase tracking-[2px] mb-6">
              <Link to="/" className="hover:text-brand-blue transition-colors no-underline text-brand-purple">Intelligence Home</Link>
              <ChevronRight size={12} />
              <Link to="/state/texas" className="hover:text-brand-blue transition-colors no-underline text-brand-purple">Texas Intelligence</Link>
              <ChevronRight size={12} />
              <span>City Comparison</span>
            </div>

            <h1 className="text-[48px] md:text-[72px] lg:text-[80px] font-extrabold leading-[1.05] tracking-[-2px] text-navy mb-6">
              PTA in {cityName}<br />
              <em className="italic font-serif bg-linear-to-br from-brand-purple to-brand-blue bg-clip-text text-transparent not-italic">Market Search.</em>
            </h1>

            <p className="text-lg text-text-mid max-w-[600px] leading-relaxed mb-10">
              High-intent comparison of local programs, workforce demand, and ROI metrics for Physical Therapist Assistants in the {cityName} area.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-linear-to-br from-brand-purple to-brand-blue text-white border-none px-8 py-4 font-bold rounded-xl cursor-pointer transition-all shadow-[0_6px_24px_rgba(107,72,200,0.35)] hover:-translate-y-0.5 hover:shadow-[0_10px_36px_rgba(107,72,200,0.45)] flex items-center gap-2 group">
                Compare Local Schools
                <span className="text-amber transition-transform group-hover:translate-x-1">→</span>
              </button>
              <button className="bg-white text-navy border-1.5 border-brand-purple/20 px-8 py-4 font-semibold rounded-xl cursor-pointer transition-all hover:border-brand-purple hover:text-brand-purple hover:bg-purple-soft flex items-center gap-2">
                <Calculator size={18} />
                ROI Calculator
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* City Metrics Bento Grid */}
      <section className="px-6 md:px-12 py-20 bg-bg-main">
        <div className="max-w-7xl mx-auto w-full">
          <Reveal className="mb-12">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[1.5px] uppercase text-brand-purple mb-3.5">
              <div className="w-[18px] h-0.5 bg-brand-purple rounded-sm" />
              Local Market Snapshot
            </div>
            <h2 className="text-[36px] md:text-[48px] font-extrabold text-navy tracking-tight leading-[1.1]">
              {cityName} Performance.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { label: `Median ${cityName} Salary`, value: '$71,200', sub: 'Top 10% in State', icon: DollarSign, color: 'bg-purple-soft', iconColor: 'text-brand-purple' },
              { label: 'Programs (35mi)', value: '6', sub: 'High Availability', icon: MapPin, color: 'bg-sky', iconColor: 'text-brand-blue' },
              { label: 'Tuition Range', value: '$6.5k - $32k', sub: 'Public vs Private', icon: Calculator, color: 'bg-teal-light', iconColor: 'text-brand-teal' },
              { label: 'Est. Payback Time', value: '14 Months', sub: 'Rapid ROI', icon: Clock, color: 'bg-mint', iconColor: 'text-sage' },
              { label: 'Market Score', value: '92/100', sub: 'High Confidence', icon: TrendingUp, color: 'bg-amber/10', iconColor: 'text-amber' },
            ].map((metric, i) => (
              <Reveal key={i} delay={i.toString()} className="bg-white border border-brand-purple/10 rounded-2xl p-6 transition-all hover:border-brand-purple/30 hover:shadow-lg hover:-translate-y-1">
                <div className={`w-12 h-12 rounded-xl ${metric.color} flex items-center justify-center mb-5`}>
                  <metric.icon size={24} className={metric.iconColor} />
                </div>
                <div className="text-[10px] font-bold text-text-light uppercase tracking-widest mb-2">{metric.label}</div>
                <div className="text-2xl font-extrabold text-navy mb-1">{metric.value}</div>
                <div className="text-[12px] text-text-mid font-medium">{metric.sub}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Analysis Grid */}
      <section className="px-6 md:px-12 py-24 bg-white">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left: Charts & Comparison Table */}
          <div className="lg:col-span-2 space-y-12">
            <Reveal>
              <div className="bg-white border border-brand-purple/10 rounded-3xl p-8 shadow-[0_10px_40px_rgba(107,72,200,0.05)]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                  <div>
                    <h3 className="text-2xl font-extrabold text-navy mb-4">{cityName} Workforce Snapshot</h3>
                    <p className="text-text-mid text-[15px] leading-relaxed mb-6">
                      The {cityName} metro area remains one of the highest-demand regions for PTAs. Local healthcare systems like Baylor Scott & White and UT Southwestern are actively expanding outpatient rehabilitation facilities.
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="bg-brand-teal/10 text-brand-teal px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest">
                        High Demand Market
                      </div>
                      <div className="text-text-light text-[11px] font-bold uppercase tracking-widest">
                        +4.2% Salary Growth (YoY)
                      </div>
                    </div>
                  </div>
                  <div className="h-56 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={DALLAS_SALARY_TREND}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#7a95aa', fontWeight: 600 }} />
                        <YAxis hide domain={['dataMin - 5000', 'dataMax + 5000']} />
                        <Tooltip 
                          contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 50px rgba(15,45,74,0.15)', padding: '12px' }}
                          itemStyle={{ fontWeight: 700, color: '#0f2d4a' }}
                          labelStyle={{ fontWeight: 600, color: '#7a95aa', marginBottom: '4px' }}
                          formatter={(value: number) => [`$${value.toLocaleString()}`, `${cityName} Median`]}
                        />
                        <Line type="monotone" dataKey="salary" stroke="#6b48c8" strokeWidth={4} dot={{ r: 6, fill: '#6b48c8', strokeWidth: 3, stroke: '#fff' }} activeDot={{ r: 8, strokeWidth: 0 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="bg-white border border-brand-purple/10 rounded-3xl overflow-hidden shadow-[0_10px_40px_rgba(107,72,200,0.05)]">
                <div className="p-8 border-b border-brand-purple/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-extrabold text-navy">{cityName} Program Comparison</h3>
                    <p className="text-sm text-text-mid mt-1">ROI-focused analysis of local accredited programs.</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-bg-main border border-brand-purple/10 rounded-xl text-[11px] font-bold text-brand-purple uppercase tracking-widest hover:bg-purple-soft transition-colors">
                      <Filter size={14} />
                      Sort By: Tuition
                    </button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-purple-soft/30 text-[11px] font-bold text-brand-purple uppercase tracking-widest">
                        <th className="px-8 py-5">Program</th>
                        <th className="px-8 py-5">Tuition</th>
                        <th className="px-8 py-5">Pass Rate</th>
                        <th className="px-8 py-5">Est. Payback</th>
                        <th className="px-8 py-5"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-purple/5">
                      {TEXAS_PTA_PROGRAMS.map((program) => (
                        <tr key={program.id} className="hover:bg-purple-soft/10 transition-colors group">
                          <td className="px-8 py-5">
                            <div className="font-bold text-navy">{program.name}</div>
                            <div className="text-[10px] text-text-light font-bold uppercase tracking-widest mt-0.5">{program.city} · {program.distance}mi</div>
                          </td>
                          <td className="px-8 py-5">
                            <div className="text-navy font-extrabold">${program.tuition.toLocaleString()}</div>
                            <div className="text-[10px] text-text-mid font-medium">{program.length}</div>
                          </td>
                          <td className="px-8 py-5">
                            <span className="text-sm font-bold text-brand-teal">{program.passRate}%</span>
                          </td>
                          <td className="px-8 py-5">
                            <div className="text-navy font-extrabold">{program.paybackMonths} Months</div>
                            <div className="text-[10px] text-text-light font-bold uppercase tracking-widest">ROI Window</div>
                          </td>
                          <td className="px-8 py-5 text-right space-y-2">
                            <button className="block w-full text-center bg-brand-purple text-white py-2 px-4 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-brand-blue transition-all shadow-sm">
                              Request Info
                            </button>
                            <button className="block w-full text-center bg-white border border-brand-purple/10 text-brand-purple py-2 px-4 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-purple-soft transition-all">
                              Save School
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

          {/* Right: Spotlight & Timeline */}
          <div className="space-y-12">
            <Reveal>
              <div className="bg-white border border-brand-purple/10 rounded-3xl overflow-hidden shadow-[0_10px_40px_rgba(107,72,200,0.05)]">
                <div className="bg-linear-to-br from-brand-purple to-brand-blue p-6 text-white">
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest opacity-80 mb-2">
                    <Star size={16} fill="currentColor" />
                    Hidden Gem Spotlight
                  </div>
                  <h3 className="text-2xl font-extrabold">Dallas College - Brookhaven</h3>
                </div>
                <div className="p-8 space-y-8">
                  <div className="space-y-6">
                    <div className="flex justify-between items-center pb-4 border-b border-brand-purple/5">
                      <span className="text-sm text-text-mid font-medium">Data Justification</span>
                      <span className="text-[11px] font-bold text-brand-purple uppercase tracking-widest">Top 5% ROI</span>
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <div className="text-[10px] font-bold text-text-light uppercase tracking-widest mb-2">Tuition</div>
                        <div className="text-2xl font-extrabold text-navy">$6,500</div>
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-text-light uppercase tracking-widest mb-2">Pass Rate</div>
                        <div className="text-2xl font-extrabold text-brand-teal">98%</div>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-text-mid leading-relaxed italic border-l-4 border-brand-purple/20 pl-4">
                    "Brookhaven offers the lowest tuition in the Dallas metroplex while maintaining one of the highest NPTE pass rates in the state."
                  </p>
                  <button className="w-full bg-navy text-white py-4 rounded-xl font-bold text-sm hover:bg-brand-purple transition-all shadow-lg">
                    View Program Intelligence
                  </button>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="bg-white border border-brand-purple/10 rounded-3xl p-8 shadow-[0_10px_40px_rgba(107,72,200,0.05)]">
                <h3 className="text-2xl font-extrabold text-navy mb-8">Cohort Timeline</h3>
                <div className="space-y-8">
                  {[
                    { label: 'Next Cohort Start', value: 'August 2026', sub: 'Application deadline: May 15', icon: Calendar, color: 'bg-purple-soft', iconColor: 'text-brand-purple' },
                    { label: 'Graduation Target', value: 'May 2028', sub: '22-month track', icon: CheckCircle2, color: 'bg-teal-light', iconColor: 'text-brand-teal' },
                    { label: 'First Paycheck Est.', value: 'July 2028', sub: 'Post-NPTE licensure', icon: Award, color: 'bg-amber/10', iconColor: 'text-amber' },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center shrink-0 shadow-sm`}>
                        <item.icon size={22} className={item.iconColor} />
                      </div>
                      <div>
                        <div className="text-base font-extrabold text-navy">{item.label}</div>
                        <div className="text-sm text-text-mid font-bold">{item.value}</div>
                        <div className="text-xs text-text-light mt-0.5">{item.sub}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-10 p-6 bg-bg-main rounded-2xl border border-brand-purple/5">
                  <div className="text-[10px] font-bold text-text-light uppercase tracking-widest mb-3">Market Confidence Score</div>
                  <div className="flex items-center gap-4">
                    <div className="flex-1 h-2.5 bg-white rounded-full overflow-hidden shadow-inner">
                      <div className="h-full bg-linear-to-r from-brand-purple to-brand-blue" style={{ width: '92%' }} />
                    </div>
                    <span className="text-base font-extrabold text-navy">92/100</span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="space-y-4">
                <button className="w-full bg-linear-to-br from-brand-purple to-brand-blue text-white py-4 rounded-2xl font-bold shadow-xl hover:-translate-y-0.5 transition-all">
                  Create Your {cityName} PTA Dashboard
                </button>
                <button className="w-full bg-white border border-brand-purple/10 text-navy py-4 rounded-2xl font-bold hover:bg-purple-soft transition-all">
                  Compare Programs Side by Side
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
