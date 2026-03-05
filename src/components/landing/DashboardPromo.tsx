import React from 'react';
import Reveal from './Reveal';

const DashboardPromo = () => {
  return (
    <section className="bg-[#e8f4fd] px-6 md:px-12 py-24 relative overflow-hidden border-y border-[#cce3f5]">
      {/* Background elements */}
      <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(42,122,191,0.08)_0%,transparent_65%)] pointer-events-none" />
      <div className="absolute bottom-[-80px] left-[-80px] w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(14,158,140,0.07)_0%,transparent_65%)] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[72px] items-center max-w-6xl mx-auto relative z-1">
        <Reveal>
          <div className="inline-flex items-center gap-2 bg-brand-teal/10 border border-brand-teal/25 rounded-full px-3.5 py-1.5 text-[11px] font-bold tracking-wider uppercase text-brand-teal mb-6">
            <div className="w-1.5 h-1.5 bg-brand-teal rounded-full animate-pulse" />
            Key Feature
          </div>
          <h2 className="text-[42px] font-bold text-navy leading-[1.15] tracking-tight mb-4 font-serif">
            Build your personal<br />
            <em className="italic bg-linear-to-br from-brand-blue to-brand-teal bg-clip-text text-transparent not-italic">career dashboard.</em>
          </h2>
          <p className="text-base text-text-mid leading-relaxed mb-10">Track your top careers, compare programs, and receive updates tailored to your goals.</p>

          <div className="flex flex-col gap-3.5 mb-11">
            {[
              "Save careers and locations",
              "Compare schools side-by-side",
              "Track tuition and salary updates",
              "Get alerts if accreditation changes"
            ].map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3.5">
                <div className="w-[22px] h-[22px] bg-linear-to-br from-brand-teal to-teal-mid rounded-full flex items-center justify-center text-[11px] text-white font-extrabold shrink-0">✓</div>
                <div className="text-base font-medium text-navy">{feature}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3.5 items-center">
            <button className="bg-linear-to-br from-brand-teal to-teal-mid text-white border-none px-7 py-4 font-bold rounded-xl cursor-pointer transition-all shadow-[0_8px_24px_rgba(14,158,140,0.25)] hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(14,158,140,0.35)] text-[15px]">
              Create Your Free Dashboard →
            </button>
            <button className="bg-white text-navy border-1.5 border-brand-blue/10 px-7 py-4 font-semibold rounded-xl cursor-pointer transition-all hover:border-brand-teal hover:text-brand-teal text-[15px]">
              See How It Works
            </button>
          </div>
        </Reveal>

        <Reveal className="hidden lg:block">
          <div className="bg-white border border-brand-blue/10 rounded-[20px] overflow-hidden shadow-[0_24px_64px_rgba(15,45,74,0.12),0_4px_16px_rgba(15,45,74,0.06)]">
            <div className="flex items-center justify-between px-5 py-4 bg-navy border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 bg-linear-to-br from-brand-teal to-teal-mid rounded-lg flex items-center justify-center text-xs font-extrabold text-white">JD</div>
                <div className="text-sm font-bold text-white/90">My Career Dashboard</div>
              </div>
              <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider uppercase text-white/40">
                <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                Active Session
              </div>
            </div>

            <div className="p-5 flex flex-col gap-3 bg-[#f8fafc]">
              <div className="grid grid-cols-2 gap-2.5">
                <div className="bg-white border border-brand-blue/10 rounded-xl p-3.5">
                  <div className="text-[9px] font-bold tracking-widest uppercase text-brand-teal mb-1.5">Saved Career</div>
                  <div className="text-[15px] font-bold text-navy leading-tight">Physical Therapist Assistant</div>
                </div>
                <div className="bg-white border border-brand-blue/10 rounded-xl p-3.5">
                  <div className="text-[9px] font-bold tracking-widest uppercase text-brand-teal mb-1.5">Target State</div>
                  <div className="text-[15px] font-bold text-navy leading-tight">Texas</div>
                </div>
              </div>

              <div>
                <div className="text-[9px] font-bold tracking-widest uppercase text-text-light mb-2 px-1">Shortlisted Programs</div>
                <div className="flex items-center justify-between bg-white border border-brand-blue/10 rounded-lg p-3 mb-1.5">
                  <div className="text-[13px] font-semibold text-navy">Dallas College – Brookhaven</div>
                  <div className="text-[9px] font-bold tracking-wider uppercase text-brand-teal bg-brand-teal/10 border border-brand-teal/20 px-2 py-1 rounded-md">CAPTE Accredited</div>
                </div>
                <div className="flex items-center justify-between bg-white border border-brand-blue/10 rounded-lg p-3">
                  <div className="text-[13px] font-semibold text-navy">Collin College</div>
                  <div className="text-[9px] font-bold tracking-wider uppercase text-brand-teal bg-brand-teal/10 border border-brand-teal/20 px-2 py-1 rounded-md">CAPTE Accredited</div>
                </div>
              </div>

              <div className="flex items-center justify-between bg-white border border-brand-blue/10 rounded-lg p-4">
                <div>
                  <div className="text-[9px] font-bold tracking-widest uppercase text-text-light mb-1">Timeline to First Paycheck</div>
                  <div className="text-xl font-extrabold text-navy tracking-tight">14 Months</div>
                </div>
                <div className="flex items-center gap-1.5 bg-yellow-400/10 border border-yellow-400/30 rounded-lg px-3 py-1.5 text-[11px] font-bold text-yellow-600">
                  ↗ Salary Update: +2.3%
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default DashboardPromo;
