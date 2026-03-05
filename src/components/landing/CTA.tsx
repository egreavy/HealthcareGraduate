import React from 'react';
import Reveal from './Reveal';
import { Link } from 'react-router-dom';

const CTA = () => {
  return (
    <section className="px-6 md:px-12 py-[120px] bg-navy text-center relative overflow-hidden">
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[radial-gradient(circle,rgba(42,122,191,0.25)_0%,transparent_70%)] pointer-events-none" />
      
      <Reveal className="relative z-1">
        <div className="text-[11px] font-bold tracking-[2px] uppercase text-brand-teal mb-5">Free · No account required to explore</div>
        <h2 className="text-[42px] md:text-[72px] lg:text-[80px] font-extrabold text-white tracking-[-2px] leading-[1.05] mb-5">
          Your career<br />
          <em className="italic font-serif bg-linear-to-br from-[#60c4f0] to-[#6ee7b7] bg-clip-text text-transparent not-italic">starts now.</em>
        </h2>
        <p className="text-[17px] text-white/60 max-w-[460px] mx-auto leading-relaxed mb-12">Take the 3-question quiz and get matched to healthcare careers in under 2 minutes.</p>
        
        <div className="flex flex-wrap justify-center gap-3.5">
          <Link to="/career/pta" className="bg-white text-navy border-none px-8 py-4 font-bold rounded-xl cursor-pointer transition-all hover:bg-sky hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.2)] text-[15px] no-underline">
            Take the Career Quiz →
          </Link>
          <Link to="/career/pta" className="bg-transparent text-white/80 border-1.5 border-white/20 px-8 py-4 font-semibold rounded-xl cursor-pointer transition-all hover:border-white/50 hover:bg-white/10 text-[15px] no-underline">
            Build My Dashboard
          </Link>
        </div>
      </Reveal>
    </section>
  );
};

export default CTA;
