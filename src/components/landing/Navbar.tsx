import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-6 md:px-12 py-4 bg-white/92 backdrop-blur-lg border-b border-brand-blue/10 shadow-sm">
      <Link className="flex items-center gap-2.5 no-underline" to="/">
        <div className="flex flex-col leading-none">
          <div className="text-xl md:text-2xl font-extrabold text-navy tracking-tight leading-[1.1]">
            Healthcare<span className="bg-linear-to-br from-brand-blue to-brand-teal bg-clip-text text-transparent">Graduate</span>
          </div>
          <div className="text-[10px] md:text-[11px] font-medium text-text-light tracking-wide mt-0.5">
            The smarter path to healthcare careers
          </div>
        </div>
      </Link>
      
      <div className="hidden lg:flex items-center gap-1">
        <Link className="flex items-center gap-2 px-4 py-2 text-[15px] font-semibold text-text-mid hover:text-brand-blue hover:bg-sky rounded-lg transition-all" to="/career/pta">
          <span>📊</span> Careers
        </Link>
        <Link className="flex items-center gap-2 px-4 py-2 text-[15px] font-semibold text-text-mid hover:text-brand-blue hover:bg-sky rounded-lg transition-all" to="/state/texas">
          <span>🗺️</span> State
        </Link>
        <Link className="flex items-center gap-2 px-4 py-2 text-[15px] font-semibold text-text-mid hover:text-brand-blue hover:bg-sky rounded-lg transition-all" to="/city/dallas">
          <span>🏙️</span> City
        </Link>
        <Link className="flex items-center gap-2 px-4 py-2 text-[15px] font-semibold text-text-mid hover:text-brand-blue hover:bg-sky rounded-lg transition-all" to="/city/dallas">
          <span>🔍</span> Search
        </Link>
      </div>

      <Link to="/career/pta" className="bg-linear-to-br from-brand-blue to-brand-teal text-white border-none px-6 py-2.5 font-bold rounded-xl cursor-pointer transition-all shadow-[0_4px_16px_rgba(42,122,191,0.3)] hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(42,122,191,0.4)] text-sm no-underline">
        Get Started →
      </Link>
    </nav>
  );
};

export default Navbar;
