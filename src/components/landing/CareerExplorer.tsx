import React from 'react';
import Reveal from './Reveal';
import CountUp from './CountUp';

const CareerExplorer = () => {
  const careers = [
    {
      name: "Physical Therapist Assistant",
      demand: "High Demand",
      demandType: "high",
      salary: 64000,
      context: "Typical starting salary · $5,300/month at age 20",
      program: "20–24 mo",
      programs: "385",
      accreditation: "CAPTE",
      accent: "bg-linear-to-r from-brand-blue to-brand-teal"
    },
    {
      name: "Dental Hygienist",
      demand: "Stable",
      demandType: "stable",
      salary: 81000,
      context: "Typical starting salary · Highest in this category",
      program: "24 mo",
      programs: "330",
      accreditation: "CODA",
      accent: "bg-linear-to-r from-brand-teal to-brand-purple"
    },
    {
      name: "Respiratory Therapist",
      demand: "High Demand",
      demandType: "high",
      salary: 70000,
      context: "Typical starting salary · +8% job growth by 2030",
      program: "24 mo",
      programs: "400",
      accreditation: "CoARC",
      accent: "bg-linear-to-r from-brand-purple to-brand-blue"
    },
    {
      name: "Radiologic Technologist",
      demand: "Moderate",
      demandType: "moderate",
      salary: 67000,
      context: "Typical starting salary · Hospital & clinic options",
      program: "24 mo",
      programs: "600",
      accreditation: "JRCERT",
      accent: "bg-linear-to-r from-brand-blue to-brand-teal"
    },
    {
      name: "Surgical Technologist",
      demand: "High Demand",
      demandType: "high",
      salary: 56000,
      context: "Typical starting salary · Fast track: 12 months possible",
      program: "12–24 mo",
      programs: "450",
      accreditation: "CAAHEP",
      accent: "bg-linear-to-r from-brand-teal to-brand-purple"
    },
    {
      name: "Medical Assistant",
      demand: "High Demand",
      demandType: "high",
      salary: 42000,
      context: "Typical starting salary · Best entry point to advance",
      program: "9–12 mo",
      programs: "1,200",
      accreditation: "CAAHEP",
      accent: "bg-linear-to-r from-brand-purple to-brand-blue"
    }
  ];

  return (
    <section className="px-6 md:px-12 py-24 bg-white" id="careers">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-11 max-w-7xl mx-auto w-full">
        <Reveal>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[1.5px] uppercase text-brand-teal mb-3.5">
            <div className="w-[18px] h-0.5 bg-brand-teal rounded-sm" />
            Career Explorer
          </div>
          <h2 className="text-[36px] md:text-[56px] font-extrabold text-navy tracking-tight leading-[1.1]">
            The roles.<br />
            <em className="italic font-serif text-brand-blue not-italic">The real numbers.</em>
          </h2>
        </Reveal>
        <Reveal delay="1" className="mt-4 md:mt-0">
          <a href="#" className="text-brand-blue no-underline text-sm font-bold flex items-center gap-1.5 transition-all hover:gap-2.5">
            View All 18 Careers <span className="text-amber">→</span>
          </a>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-7xl mx-auto w-full">
        {careers.map((career, idx) => (
          <Reveal key={idx} delay={(idx % 3 + 1).toString()} className="group bg-bg-main border-1.5 border-brand-blue/10 rounded-[18px] p-7 transition-all cursor-pointer relative overflow-hidden hover:bg-white hover:border-blue-light hover:-translate-y-1 hover:shadow-2xl">
            <div className={`absolute top-0 left-0 right-0 h-[3px] rounded-t-[18px] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100 ${career.accent}`} />
            
            <div className="flex items-start justify-between gap-2.5 mb-4.5">
              <div className="text-lg font-extrabold text-navy leading-tight">{career.name}</div>
              <div className={`text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full whitespace-nowrap shrink-0 border ${
                career.demandType === 'high' ? 'bg-teal-light text-brand-teal border-brand-teal/25' :
                career.demandType === 'stable' ? 'bg-purple-soft text-brand-purple border-brand-purple/20' :
                'bg-sky text-brand-blue border-brand-blue/20'
              }`}>
                {career.demand}
              </div>
            </div>

            <div className="text-[52px] font-extrabold text-amber tracking-[-2px] leading-none mb-1">
              <CountUp end={career.salary / 1000} prefix="$" suffix="K" />
            </div>
            <div className="text-xs text-text-light mb-5">
              {career.context.split('·')[0].trim()} · <strong className="text-brand-blue font-semibold">{career.context.split('·')[1].trim()}</strong>
            </div>

            <div className="flex gap-5 pt-4.5 border-t border-brand-blue/10">
              <div className="flex flex-col">
                <div className="text-[10px] text-text-light uppercase tracking-wider mb-0.5">Program</div>
                <div className="text-[13px] font-bold text-navy">{career.program}</div>
              </div>
              <div className="flex flex-col">
                <div className="text-[10px] text-text-light uppercase tracking-wider mb-0.5">Programs</div>
                <div className="text-[13px] font-bold text-navy">{career.programs}</div>
              </div>
              <div className="flex flex-col">
                <div className="text-[10px] text-text-light uppercase tracking-wider mb-0.5">Accreditation</div>
                <div className="text-[13px] font-bold text-navy">{career.accreditation}</div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default CareerExplorer;
