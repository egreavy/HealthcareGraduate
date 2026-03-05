import React from 'react';
import Reveal from './Reveal';

const Features = () => {
  return (
    <section className="px-6 md:px-12 py-24 bg-bg-main" id="about">
      <Reveal className="max-w-7xl mx-auto w-full">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[1.5px] uppercase text-brand-teal mb-3.5">
          <div className="w-[18px] h-0.5 bg-brand-teal rounded-sm" />
          How This Platform Helps You
        </div>
        <h2 className="text-[36px] md:text-[56px] font-extrabold text-navy tracking-tight leading-[1.1] mb-3.5">
          Everything you need to<br />
          <em className="italic font-serif text-brand-blue not-italic">choose smarter.</em>
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-7xl mx-auto w-full mt-12">
        <Reveal delay="1" className="bg-white border border-brand-blue/10 rounded-[18px] p-8 transition-all hover:border-blue-light hover:shadow-md hover:-translate-y-0.5">
          <div className="w-[52px] h-[52px] rounded-2xl bg-sky flex items-center justify-center text-2xl mb-4.5">📊</div>
          <div className="text-[17px] font-extrabold text-navy mb-2">1. Compare Career Paths</div>
          <div className="text-sm text-text-mid leading-relaxed">See salary, demand, and program length across 18 healthcare careers.</div>
        </Reveal>

        <Reveal delay="2" className="bg-white border border-brand-blue/10 rounded-[18px] p-8 transition-all hover:border-blue-light hover:shadow-md hover:-translate-y-0.5">
          <div className="w-[52px] h-[52px] rounded-2xl bg-teal-light flex items-center justify-center text-2xl mb-4.5">🏫</div>
          <div className="text-[17px] font-extrabold text-navy mb-2">2. Analyze Accredited Programs</div>
          <div className="text-sm text-text-mid leading-relaxed">Filter schools by tuition, pass rates, accreditation, and location.</div>
        </Reveal>

        <Reveal delay="3" className="bg-white border border-brand-blue/10 rounded-[18px] p-8 transition-all hover:border-blue-light hover:shadow-md hover:-translate-y-0.5">
          <div className="w-[52px] h-[52px] rounded-2xl bg-purple-soft flex items-center justify-center text-2xl mb-4.5">🗺️</div>
          <div className="text-[17px] font-extrabold text-navy mb-2">3. Map Your Timeline</div>
          <div className="text-sm text-text-mid leading-relaxed">See your path from high school graduation to first paycheck.</div>
        </Reveal>
      </div>
    </section>
  );
};

export default Features;
