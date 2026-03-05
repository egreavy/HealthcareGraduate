import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#070f18] px-6 md:px-12 py-9 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
      <div className="text-lg font-extrabold text-white flex items-center gap-2">
        <svg width="28" height="28" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="19,7 36,15 19,23 2,15" fill="white" opacity="0.9"/>
          <polygon points="19,23 2,15 2,16.5 19,24.5" fill="white" opacity="0.4"/>
          <rect x="33" y="15" width="2" height="9" rx="1" fill="white" opacity="0.6"/>
          <circle cx="34" cy="25" r="2" fill="white" opacity="0.7"/>
          <polyline points="10,15.5 13,15.5 14.5,12 16,19 17.5,13.5 19,17 20.5,15.5 28,15.5"
            stroke="url(#footerPulse)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          <defs>
            <linearGradient id="footerPulse" x1="10" y1="15" x2="28" y2="15" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4a9cd4"/>
              <stop offset="100%" stopColor="#1bbaa6"/>
            </linearGradient>
          </defs>
        </svg>
        Healthcare<span className="bg-linear-to-br from-[#4a9cd4] to-[#1bbaa6] bg-clip-text text-transparent">Graduate</span>
      </div>
      
      <div className="text-[13px] text-white/35">
        Data synced March 2026 · 18 careers · 50 states · 4,250+ accredited programmes
      </div>

      <div className="flex gap-6">
        {["About", "Privacy", "For Schools", "Contact"].map((link, idx) => (
          <a key={idx} href="#" className="text-white/40 no-underline text-[13px] transition-colors hover:text-white/80">
            {link}
          </a>
        ))}
      </div>
    </footer>
  );
};

export default Footer;
