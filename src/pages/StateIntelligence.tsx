import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Cell
} from 'recharts';
import { 
  MapPin, GraduationCap, Award, ChevronRight, 
  Search, Filter, Star, Info, ExternalLink,
  DollarSign, TrendingUp, BookOpen, Clock, CheckCircle2
} from 'lucide-react';
import { TEXAS_PTA_PROGRAMS } from '../constants';
import Navbar from '../components/landing/Navbar';
import Footer from '../components/landing/Footer';
import Reveal from '../components/landing/Reveal';
import { motion } from 'motion/react';

const METRO_SALARIES = [
  { city: 'Dallas-Fort Worth', salary: 71200 },
  { city: 'Houston', salary: 69800 },
  { city: 'Austin', salary: 68500 },
  { city: 'San Antonio', salary: 65400 },
  { city: 'El Paso', salary: 61200 },
];

export default function StateIntelligence() {
  const { state } = useParams();
  const stateName = state ? state.charAt(0).toUpperCase() + state.slice(1) : 'Texas';

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />
      
      {/* State Hero Section */}
      <section className="relative pt-[140px] pb-20 px-6 md:px-12 overflow-hidden bg-white">
        {/* Background Gradients */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_30%,rgba(14,158,140,0.08)_0%,transparent_70%),radial-gradient(ellipse_40%_60%_at_10%_80%,rgba(42,122,191,0.07)_0%,transparent_60%)]" />
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 text-[11px] font-bold text-brand-teal uppercase tracking-[2px] mb-6">
              <Link to="/" className="hover:text-brand-blue transition-colors no-underline text-brand-teal">Intelligence Home</Link>
              <ChevronRight size={12} />
              <Link to="/career/pta" className="hover:text-brand-blue transition-colors no-underline text-brand-teal">PTA Career Report</Link>
              <ChevronRight size={12} />
              <span>State Intelligence</span>
            </div>

            <h1 className="text-[48px] md:text-[72px] lg:text-[80px] font-extrabold leading-[1.05] tracking-[-2px] text-navy mb-6">
              PTA in {stateName}<br />
              <em className="italic font-serif bg-linear-to-br from-brand-teal to-brand-blue bg-clip-text text-transparent not-italic">State Pulse.</em>
            </h1>

            <p className="text-lg text-text-mid max-w-[600px] leading-relaxed mb-10">
              State-level workforce data, accredited program comparisons, and licensing requirements for Physical Therapist Assistants in {stateName}.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-linear-to-br from-brand-teal to-brand-blue text-white border-none px-8 py-4 font-bold rounded-xl cursor-pointer transition-all shadow-[0_6px_24px_rgba(14,158,140,0.35)] hover:-translate-y-0.5 hover:shadow-[0_10px_36px_rgba(14,158,140,0.45)] flex items-center gap-2 group">
                Compare All Programs
                <span className="text-amber transition-transform group-hover:translate-x-1">→</span>
              </button>
              <button className="bg-white text-navy border-1.5 border-brand-teal/20 px-8 py-4 font-semibold rounded-xl cursor-pointer transition-all hover:border-brand-teal hover:text-brand-teal hover:bg-mint flex items-center gap-2">
                <Search size={18} />
                Search by City
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* State Metrics Bento Grid */}
      <section className="px-6 md:px-12 py-20 bg-bg-main">
        <div className="max-w-7xl mx-auto w-full">
          <Reveal className="mb-12">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[1.5px] uppercase text-brand-teal mb-3.5">
              <div className="w-[18px] h-0.5 bg-brand-teal rounded-sm" />
              State Workforce Snapshot
            </div>
            <h2 className="text-[36px] md:text-[48px] font-extrabold text-navy tracking-tight leading-[1.1]">
              {stateName} Market Data.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'Median Salary', value: '$68,500', sub: 'Above National Avg', icon: DollarSign, color: 'bg-teal-light', iconColor: 'text-brand-teal' },
              { label: 'Job Growth', value: '+22%', sub: 'High Demand', icon: TrendingUp, color: 'bg-sky', iconColor: 'text-brand-blue' },
              { label: 'Accredited Programs', value: '32', sub: 'Statewide Coverage', icon: BookOpen, color: 'bg-purple-soft', iconColor: 'text-brand-purple' },
              { label: 'Median Tuition', value: '$8,500', sub: 'Public Institutions', icon: Clock, color: 'bg-mint', iconColor: 'text-sage' },
            ].map((metric, i) => (
              <Reveal key={i} delay={i.toString()} className="bg-white border border-brand-teal/10 rounded-2xl p-8 transition-all hover:border-brand-teal/30 hover:shadow-lg hover:-translate-y-1">
                <div className={`w-14 h-14 rounded-2xl ${metric.color} flex items-center justify-center mb-6`}>
                  <metric.icon size={28} className={metric.iconColor} />
                </div>
                <div className="text-[11px] font-bold text-text-light uppercase tracking-widest mb-2">{metric.label}</div>
                <div className="text-3xl font-extrabold text-navy mb-1">{metric.value}</div>
                <div className="text-sm text-text-mid font-medium">{metric.sub}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Analysis Grid */}
      <section className="px-6 md:px-12 py-24 bg-white">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left: Charts & Program Table */}
          <div className="lg:col-span-2 space-y-12">
            <Reveal>
              <div className="bg-white border border-brand-teal/10 rounded-3xl p-8 shadow-[0_10px_40px_rgba(14,158,140,0.05)]">
                <h3 className="text-2xl font-extrabold text-navy mb-1">Metro Salary Comparison</h3>
                <p className="text-sm text-text-mid mb-10">Top earning metropolitan areas in {stateName}.</p>

                <div className="h-[350px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={METRO_SALARIES} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                      <XAxis type="number" hide />
                      <YAxis 
                        dataKey="city" 
                        type="category" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fontSize: 13, fill: '#3d556a', fontWeight: 700 }} 
                        width={140}
                      />
                      <Tooltip 
                        cursor={{ fill: '#e6f7f5', opacity: 0.4 }}
                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 50px rgba(15,45,74,0.15)', padding: '12px' }}
                        itemStyle={{ fontWeight: 700, color: '#0f2d4a' }}
                        labelStyle={{ fontWeight: 600, color: '#7a95aa', marginBottom: '4px' }}
                        formatter={(value: number) => [`$${value.toLocaleString()}`, 'Median Salary']}
                      />
                      <Bar dataKey="salary" radius={[0, 8, 8, 0]} barSize={32}>
                        {METRO_SALARIES.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index === 0 ? '#0e9e8c' : '#2a7abf'} fillOpacity={index === 0 ? 1 : 0.7} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="bg-white border border-brand-teal/10 rounded-3xl overflow-hidden shadow-[0_10px_40px_rgba(14,158,140,0.05)]">
                <div className="p-8 border-b border-brand-teal/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-extrabold text-navy">Program Comparison Table</h3>
                    <p className="text-sm text-text-mid mt-1">Filter and compare accredited PTA programs.</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-light" size={16} />
                      <input 
                        type="text" 
                        placeholder="Search programs..."
                        className="pl-10 pr-4 py-2 bg-bg-main border border-brand-teal/10 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-teal/20 w-full md:w-64"
                      />
                    </div>
                    <button className="p-2.5 bg-bg-main border border-brand-teal/10 rounded-xl hover:bg-mint transition-colors">
                      <Filter size={18} className="text-text-mid" />
                    </button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-mint/30 text-[11px] font-bold text-brand-teal uppercase tracking-widest">
                        <th className="px-8 py-5">Program Name</th>
                        <th className="px-8 py-5">City</th>
                        <th className="px-8 py-5">Tuition</th>
                        <th className="px-8 py-5">NPTE Pass Rate</th>
                        <th className="px-8 py-5"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-teal/5">
                      {TEXAS_PTA_PROGRAMS.map((program) => (
                        <tr key={program.id} className="hover:bg-mint/10 transition-colors group">
                          <td className="px-8 py-5">
                            <div className="font-bold text-navy">{program.name}</div>
                            <div className="text-[10px] text-text-light font-bold uppercase tracking-widest mt-0.5">{program.accreditation} Accredited</div>
                          </td>
                          <td className="px-8 py-5 text-text-mid font-semibold">{program.city}</td>
                          <td className="px-8 py-5 text-navy font-extrabold">${program.tuition.toLocaleString()}</td>
                          <td className="px-8 py-5">
                            <div className="flex items-center gap-3">
                              <div className="flex-1 h-2 w-20 bg-bg-main rounded-full overflow-hidden">
                                <div className="h-full bg-brand-teal" style={{ width: `${program.passRate}%` }} />
                              </div>
                              <span className="text-sm font-bold text-navy">{program.passRate}%</span>
                            </div>
                          </td>
                          <td className="px-8 py-5 text-right">
                            <Link 
                              to="/city/dallas"
                              className="text-brand-blue font-bold text-[11px] uppercase tracking-widest hover:underline no-underline"
                            >
                              View Details
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Hidden Gems & Licensing */}
          <div className="space-y-12">
            <Reveal>
              <div className="bg-mint border border-brand-teal/10 rounded-3xl p-8 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-br from-brand-teal/10 to-transparent rounded-full -mr-16 -mt-16" />
                <div className="flex items-center gap-2 text-brand-teal mb-6 relative z-10">
                  <Star size={24} fill="currentColor" />
                  <h3 className="text-2xl font-extrabold">Hidden Gems</h3>
                </div>
                <p className="text-text-mid text-[15px] mb-8 leading-relaxed relative z-10">
                  Programs meeting our "High Value" criteria: Top quartile pass rates, stable accreditation, and below-median tuition.
                </p>
                <div className="space-y-4 relative z-10">
                  {TEXAS_PTA_PROGRAMS.slice(0, 2).map((program) => (
                    <div key={program.id} className="bg-white p-5 rounded-2xl border border-brand-teal/5 shadow-sm hover:shadow-md transition-shadow">
                      <div className="text-[10px] font-bold text-brand-teal uppercase tracking-widest mb-2">Top Value Pick</div>
                      <div className="font-bold text-navy text-base mb-3">{program.name}</div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-text-light font-medium">Tuition: <span className="text-navy font-bold">${program.tuition.toLocaleString()}</span></span>
                        <span className="text-brand-teal font-extrabold">{program.passRate}% Pass</span>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-8 flex items-center justify-center gap-2 text-[11px] font-bold text-brand-teal uppercase tracking-widest hover:underline">
                  <Info size={14} />
                  Transparent Selection Criteria
                </button>
              </div>
            </Reveal>

            <Reveal>
              <div className="bg-white border border-brand-teal/10 rounded-3xl p-8 shadow-[0_10px_40px_rgba(14,158,140,0.05)]">
                <h3 className="text-2xl font-extrabold text-navy mb-8">{stateName} Licensing</h3>
                <div className="space-y-6">
                  {[
                    { label: 'Degree Requirement', value: 'Associate Degree from CAPTE Program', icon: GraduationCap, color: 'bg-sky', iconColor: 'text-brand-blue' },
                    { label: 'Examination', value: 'NPTE-PTA National Exam', icon: Award, color: 'bg-teal-light', iconColor: 'text-brand-teal' },
                    { label: 'Jurisprudence', value: 'Texas JP Exam (PT)', icon: BookOpen, color: 'bg-purple-soft', iconColor: 'text-brand-purple' },
                    { label: 'Background Check', value: 'Fingerprinting & Criminal History', icon: CheckCircle2, color: 'bg-mint', iconColor: 'text-sage' },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className={`w-10 h-10 ${item.color} rounded-xl flex items-center justify-center shrink-0 shadow-sm`}>
                        <item.icon size={18} className={item.iconColor} />
                      </div>
                      <div>
                        <div className="text-base font-extrabold text-navy">{item.label}</div>
                        <div className="text-sm text-text-mid mt-0.5 leading-relaxed">{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-10 bg-navy text-white py-4 rounded-xl font-bold text-sm hover:bg-brand-blue transition-all shadow-lg">
                  Visit Official Licensing Board
                </button>
              </div>
            </Reveal>

            <Reveal>
              <div className="space-y-6">
                <h3 className="text-[11px] font-bold text-text-light uppercase tracking-widest">Major {stateName} Cities</h3>
                <div className="grid grid-cols-1 gap-4">
                  {['Dallas', 'Houston', 'Austin', 'San Antonio'].map((city) => (
                    <Link 
                      key={city}
                      to="/city/dallas"
                      className="flex items-center justify-between p-5 bg-white border border-brand-teal/10 rounded-2xl hover:border-brand-teal/30 hover:bg-mint/30 transition-all group no-underline"
                    >
                      <span className="font-bold text-navy group-hover:text-brand-teal transition-colors">{city} PTA Programs</span>
                      <ChevronRight size={18} className="text-text-light group-hover:text-brand-teal transition-colors" />
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
