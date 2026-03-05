import React from 'react';
import Reveal from './Reveal';

const StudentStories = () => {
  const stories = [
    {
      quote: "I started my PTA program at 18 and had a job offer before graduation. My friends are still in year 2 of their 4-year degrees.",
      author: "Marcus R.",
      detail: "PTA Student · Dallas, TX · Age 19",
      initials: "MR",
      colors: "bg-sky text-brand-blue",
      accent: "from-brand-blue to-brand-teal"
    },
    {
      quote: "I had no idea dental hygiene paid $80K. Now I'm enrolled at a CODA-accredited program 10 minutes from home.",
      author: "Jasmine L.",
      detail: "Pre-enrolment · Atlanta, GA · Age 17",
      initials: "JL",
      colors: "bg-teal-light text-brand-teal",
      accent: "from-brand-teal to-brand-purple"
    },
    {
      quote: "My mum thought I needed a 4-year degree. I showed her the salary data and accreditation details. She helped me apply.",
      author: "Diego K.",
      detail: "Respiratory Therapy Student · Phoenix, AZ · Age 18",
      initials: "DK",
      colors: "bg-purple-soft text-brand-purple",
      accent: "from-brand-purple to-brand-blue"
    }
  ];

  return (
    <section className="px-6 md:px-12 py-24 bg-bg-main" id="stories">
      <Reveal className="max-w-7xl mx-auto w-full">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[1.5px] uppercase text-brand-teal mb-3.5">
          <div className="w-[18px] h-0.5 bg-brand-teal rounded-sm" />
          Student Stories
        </div>
        <h2 className="text-[36px] md:text-[56px] font-extrabold text-navy tracking-tight leading-[1.1]">
          People who<br />
          <em className="italic font-serif text-brand-blue not-italic">launched early.</em>
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12 max-w-7xl mx-auto w-full">
        {stories.map((s, idx) => (
          <Reveal key={idx} delay={idx.toString()} className="bg-white border border-brand-blue/10 rounded-[18px] p-7 shadow-sm transition-all relative overflow-hidden hover:-translate-y-1 hover:shadow-md">
            <div className={`absolute top-0 left-0 w-1 h-full bg-linear-to-b ${s.accent}`} />
            
            <div className="flex gap-0.5 mb-3.5">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-500 text-sm">★</span>
              ))}
            </div>

            <p className="font-serif italic text-base leading-relaxed text-text-dark mb-5.5">"{s.quote}"</p>

            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-extrabold text-sm shrink-0 ${s.colors}`}>
                {s.initials}
              </div>
              <div>
                <div className="text-sm font-bold text-navy">{s.author}</div>
                <div className="text-[12px] text-text-light mt-0.5">{s.detail}</div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default StudentStories;
