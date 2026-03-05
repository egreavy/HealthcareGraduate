import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 pt-[130px] pb-20 overflow-hidden bg-white">
      {/* Background Gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_30%,rgba(42,122,191,0.08)_0%,transparent_70%),radial-gradient(ellipse_40%_60%_at_90%_80%,rgba(14,158,140,0.07)_0%,transparent_60%),radial-gradient(ellipse_50%_40%_at_10%_60%,rgba(107,72,200,0.05)_0%,transparent_60%)]" />
      </div>

      {/* Decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute opacity-[0.07] top-[15%] right-[25%] w-6 h-6">
          <div className="absolute w-[3px] h-6 top-0 left-1/2 -translate-x-1/2 bg-brand-blue rounded-sm" />
          <div className="absolute w-6 h-[3px] top-1/2 left-0 -translate-y-1/2 bg-brand-blue rounded-sm" />
        </div>
        <div className="absolute opacity-[0.07] top-[60%] right-[8%] w-[18px] h-[18px]">
          <div className="absolute w-[3px] h-[18px] top-0 left-1/2 -translate-x-1/2 bg-brand-blue rounded-sm" />
          <div className="absolute w-[18px] h-[3px] top-1/2 left-0 -translate-y-1/2 bg-brand-blue rounded-sm" />
        </div>
        <div className="absolute opacity-[0.07] bottom-[20%] right-[35%] w-3.5 h-3.5">
          <div className="absolute w-[3px] h-3.5 top-0 left-1/2 -translate-x-1/2 bg-brand-blue rounded-sm" />
          <div className="absolute w-3.5 h-[3px] top-1/2 left-0 -translate-y-1/2 bg-brand-blue rounded-sm" />
        </div>
        <div className="absolute opacity-[0.07] top-[30%] left-[5%] w-5 h-5">
          <div className="absolute w-[3px] h-5 top-0 left-1/2 -translate-x-1/2 bg-brand-blue rounded-sm" />
          <div className="absolute w-5 h-[3px] top-1/2 left-0 -translate-y-1/2 bg-brand-blue rounded-sm" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-16 items-center max-w-7xl mx-auto w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col"
        >
          <div className="inline-flex items-center gap-2 bg-sky border border-brand-blue/20 text-brand-blue text-[11px] font-bold tracking-[1.5px] uppercase px-4 py-1.5 rounded-full mb-7 w-fit">
            <div className="w-1.5 h-1.5 bg-brand-teal rounded-full animate-pulse" />
            2026 Healthcare Workforce Data · Updated March 2026
          </div>

          <h1 className="text-[48px] md:text-[72px] lg:text-[88px] font-extrabold leading-[1.05] tracking-[-2px] max-w-[780px] text-navy">
            Your healthcare<br />career starts<br />
            <em className="italic font-serif bg-linear-to-br from-brand-blue to-brand-teal bg-clip-text text-transparent not-italic">before 21.</em>
          </h1>

          <p className="text-lg text-text-mid max-w-[500px] leading-relaxed mt-6 font-normal">
            Discover in-demand healthcare careers you can launch in <strong className="text-navy font-bold">24 months or less</strong> — with real salary data, accredited programs, and clear step-by-step timelines.
          </p>

          <div className="flex flex-wrap gap-3.5 mt-10">
            <Link to="/career/pta" className="bg-linear-to-br from-brand-blue to-brand-teal text-white border-none px-8 py-4 font-bold rounded-xl cursor-pointer transition-all shadow-[0_6px_24px_rgba(42,122,191,0.35)] hover:-translate-y-0.5 hover:shadow-[0_10px_36px_rgba(42,122,191,0.45)] flex items-center gap-2 group no-underline">
              Explore Careers Near You 
              <span className="text-amber transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <Link to="/career/pta" className="bg-white text-navy border-1.5 border-brand-blue/20 px-8 py-4 font-semibold rounded-xl cursor-pointer transition-all hover:border-brand-blue hover:text-brand-blue hover:bg-sky no-underline">
              Build Your Dashboard
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-7 mt-9">
            <div className="flex items-center gap-2">
              <div className="w-[18px] h-[18px] rounded-full relative flex items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-green-400/25 animate-[ping_1.8s_ease-out_infinite]" />
                <div className="w-2.5 h-2.5 bg-green-400 rounded-full relative z-1" />
              </div>
              <span className="text-sm font-semibold text-text-light">Updated March 2026</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-[18px] h-[18px] bg-linear-to-br from-brand-teal to-teal-mid rounded-full flex items-center justify-center text-[9px] text-white font-extrabold">✓</div>
              <span className="text-sm font-semibold text-text-light">4,250+ Accredited Programs</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-[18px] h-[18px] bg-linear-to-br from-brand-teal to-teal-mid rounded-full flex items-center justify-center text-[9px] text-white font-extrabold">✓</div>
              <span className="text-sm font-semibold text-text-light">50 States Covered</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="hidden lg:block w-[420px] relative"
        >
          {/* Main Image Card */}
          <div className="w-full rounded-3xl overflow-hidden relative shadow-2xl bg-linear-to-br from-[#c8dff0] via-[#a8cce8] to-[#c5e8e3]">
            <img 
              src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&q=80&w=1200" 
              alt="Healthcare student smiling in classroom" 
              className="w-full h-auto block"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Floating National Proof Card */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="absolute -left-16 top-1/4 bg-white rounded-2xl p-5 shadow-[0_20px_50px_rgba(15,45,74,0.15)] border border-brand-blue/5 w-[240px] z-10"
          >
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-sky flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-brand-blue">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <div className="text-[10px] font-bold tracking-wider uppercase text-text-mid">National Database</div>
            </div>

            <div className="space-y-3">
              <Link to="/career/pta" className="flex items-center justify-between no-underline group">
                <span className="text-[13px] font-medium text-text-mid group-hover:text-brand-blue transition-colors">Careers</span>
                <span className="text-[13px] font-bold text-navy group-hover:text-brand-blue transition-colors">18 Roles</span>
              </Link>
              <Link to="/state/texas" className="flex items-center justify-between no-underline group">
                <span className="text-[13px] font-medium text-text-mid group-hover:text-brand-blue transition-colors">Programs</span>
                <span className="text-[13px] font-bold text-navy group-hover:text-brand-blue transition-colors">4,250+</span>
              </Link>
              <Link to="/state/texas" className="flex items-center justify-between no-underline group">
                <span className="text-[13px] font-medium text-text-mid group-hover:text-brand-blue transition-colors">Coverage</span>
                <span className="text-[13px] font-bold text-navy group-hover:text-brand-blue transition-colors">50 States</span>
              </Link>
            </div>

            <div className="mt-4 pt-4 border-t border-brand-blue/5 flex items-center justify-between">
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-sky overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div className="text-[10px] font-bold text-brand-teal">LIVE DATA</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
