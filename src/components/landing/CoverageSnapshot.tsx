import React from 'react';
import Reveal from './Reveal';

const CoverageSnapshot = () => {
  const stats = [
    { num: "18", label: "Healthcare Careers Tracked", desc: "High-demand roles" },
    { num: "4,250+", label: "Accredited Programs Indexed", desc: "Verified institutions" },
    { num: "50", label: "States Covered", desc: "National coverage" },
    { num: "90", label: "Major Cities Tracked", desc: "Metro-level data" },
    { num: "1.2M+", label: "Data Points", desc: "Market depth" },
    { num: "Mar '26", label: "Last Updated", desc: "Data freshness" }
  ];

  return (
    <section className="bg-white border-t border-brand-blue/10 px-6 md:px-12 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[72px] items-start max-w-6xl mx-auto w-full">
        <div>
          <Reveal>
            <h2 className="text-[26px] font-extrabold text-navy tracking-tight mb-1.5">Platform Coverage Snapshot</h2>
            <p className="text-sm text-text-light mb-10">Comprehensive indexing of the 2-year healthcare workforce market.</p>
          </Reveal>
          
          <div className="grid grid-cols-2">
            {stats.map((s, idx) => (
              <Reveal key={idx} delay={(idx % 2).toString()} className={`py-5 border-brand-blue/10 ${idx % 2 === 0 ? 'pr-8 border-r' : 'pl-8'} ${idx < stats.length - 2 ? 'border-b' : ''}`}>
                <div className="text-[40px] font-extrabold tracking-tighter leading-none mb-1.5 text-navy">{s.num}</div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-brand-blue mb-0.5">{s.label}</div>
                <div className="text-xs text-text-light">{s.desc}</div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="bg-navy rounded-[20px] p-8 relative overflow-hidden">
          <div className="absolute top-[-60px] right-[-60px] w-[200px] h-[200px] bg-[radial-gradient(circle,rgba(42,122,191,0.2)_0%,transparent_70%)] pointer-events-none" />
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-linear-to-r from-brand-blue via-brand-teal to-brand-purple" />
          
          <div className="flex items-start justify-between mb-1.5">
            <h3 className="text-lg font-extrabold text-white leading-tight">Data Monitoring &amp;<br />Accreditation Sync</h3>
            <span className="text-[22px] opacity-80">🛡️</span>
          </div>

          <div className="inline-flex items-center gap-1.5 mb-6">
            <div className="w-[7px] h-[7px] bg-green-400 rounded-full animate-pulse" />
            <span className="text-[11px] font-bold tracking-widest uppercase text-green-400">Monitoring Active</span>
          </div>

          <div className="flex flex-col gap-2.5 mb-6">
            {[
              "20+ Accreditation Boards Synced",
              "State Licensing Data Integrated",
              "Workforce Data (BLS) Connected",
              "Monthly Verification Cycle"
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 transition-colors hover:bg-white/10">
                <div className="w-[22px] h-[22px] bg-linear-to-br from-brand-teal to-teal-mid rounded-full flex items-center justify-center text-[11px] text-white font-extrabold shrink-0">✓</div>
                <div className="text-sm font-semibold text-white/90">{item}</div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-5 border-t border-white/10">
            <div className="text-[11px] font-semibold tracking-wider uppercase text-white/30">System Integrity Status</div>
            <div className="text-[13px] font-bold text-green-400">↗ 100% Verified</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default CoverageSnapshot;
