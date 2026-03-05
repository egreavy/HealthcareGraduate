import React from 'react';
import Reveal from './Reveal';
import CountUp from './CountUp';

const Pathway = () => {
  const steps = [
    { num: 1, title: "Explore careers", desc: "Compare salary, demand, and program length across 18 healthcare roles." },
    { num: 2, title: "Find accredited programs", desc: "Filter by state, city, tuition, and pass rates. Accredited schools only." },
    { num: 3, title: "Build your dashboard", desc: "Save careers, shortlist schools, and track updates month by month." },
    { num: 4, title: "Launch your career", desc: "First paycheck in as little as 24 months — at age 20." }
  ];

  const milestones = [
    { month: "NOW", title: "High school junior or senior", desc: "Research CAPTE-accredited programs near you" },
    { month: "Month 1", title: "Apply to your program", desc: "Community college · $8–18K total tuition" },
    { month: "Month 12", title: "Clinical rotations begin", desc: "Real patients, real experience" },
    { month: "Month 22", title: "Pass the NPTE exam", desc: "Required in all 50 states" },
    { month: "Month 24", title: "First paycheck — $64K/year", desc: "You're 20 years old.", highlight: true }
  ];

  return (
    <section className="px-6 md:px-12 py-24 bg-white border-t border-brand-blue/10" id="how-it-works">
      <div className="text-center mb-16 max-w-7xl mx-auto w-full">
        <Reveal>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[1.5px] uppercase text-brand-teal mb-3.5">
            <div className="w-[18px] h-0.5 bg-brand-teal rounded-sm" />
            How It Works
          </div>
          <h2 className="text-[36px] md:text-[56px] font-extrabold text-navy tracking-tight leading-[1.1]">
            From high school<br />
            <em className="italic font-serif text-brand-blue not-italic">to first paycheck.</em>
          </h2>
        </Reveal>
      </div>

      <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 mb-16 max-w-7xl mx-auto w-full">
        {/* Connector line for desktop */}
        <div className="hidden lg:block absolute top-[22px] left-[12.5%] right-[12.5%] h-0.5 bg-linear-to-r from-brand-blue to-brand-teal z-0" />
        
        {steps.map((step, idx) => (
          <Reveal key={idx} delay={idx.toString()} className="flex flex-col items-center text-center px-5 relative z-1">
            <div className="text-[13px] font-extrabold text-white bg-linear-to-br from-brand-blue to-brand-teal w-11 h-11 rounded-full flex items-center justify-center shrink-0 mb-4 shadow-[0_4px_12px_rgba(42,122,191,0.25)]">
              {step.num}
            </div>
            <div className="text-[15px] font-bold text-navy mb-1.5">{step.title}</div>
            <div className="text-[13px] text-text-mid leading-relaxed">{step.desc}</div>
          </Reveal>
        ))}
      </div>

      <Reveal className="bg-navy rounded-[24px] p-9 md:p-12 relative overflow-hidden max-w-[680px] mx-auto w-full shadow-2xl">
        <div className="absolute top-[-60px] right-[-60px] w-[300px] h-[300px] bg-[radial-gradient(circle,rgba(42,122,191,0.2)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute bottom-[-60px] left-[-60px] w-[300px] h-[300px] bg-[radial-gradient(circle,rgba(107,72,200,0.1)_0%,transparent_70%)] pointer-events-none" />
        
        <div className="flex items-baseline gap-4 mb-10 relative z-1">
          <div className="text-[11px] font-bold tracking-[2px] uppercase text-white/40">Example Timeline</div>
          <div className="text-xl font-extrabold text-white tracking-tight">Physical Therapist Assistant</div>
        </div>

        <div className="relative flex flex-col gap-5">
          {/* Vertical line */}
          <div className="absolute top-[18px] bottom-[18px] left-[42px] w-0.5 bg-linear-to-b from-white/10 via-brand-teal/60 to-brand-teal" />
          
          {milestones.map((m, idx) => (
            <div key={idx} className={`flex items-start gap-5 relative z-1 ${m.highlight ? 'mt-2' : ''}`}>
              <div className={`rounded-full px-3 py-1.5 text-[11px] font-bold whitespace-nowrap min-w-[76px] text-center shrink-0 border transition-all ${
                m.highlight 
                ? 'bg-amber border-transparent text-navy shadow-[0_0_20px_rgba(245,158,11,0.3)]' 
                : 'bg-white/10 border-white/20 text-sky-300'
              }`}>
                {m.month}
              </div>
              
              <div className={`flex-1 p-4 rounded-xl transition-all ${
                m.highlight 
                ? 'bg-white/5 border border-white/10 shadow-xl' 
                : ''
              }`}>
                <div className="text-[13px] text-white/60 leading-relaxed">
                  <strong className={`block mb-1 text-[14px] font-bold ${
                    m.highlight 
                    ? 'text-white' 
                    : 'text-white/90'
                  }`}>
                    {m.highlight ? (
                      <span className="flex items-center gap-2">
                        First paycheck — <span className="text-amber"><CountUp end={64} prefix="$" suffix="K" />/year</span>
                      </span>
                    ) : m.title}
                  </strong>
                  <span className={m.highlight ? 'text-white/80' : 'text-white/50'}>{m.desc}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
};

export default Pathway;
