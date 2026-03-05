import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  TrendingUp, Clock, MapPin, GraduationCap, Award, 
  ChevronRight, Download, Share2, Map as MapIcon,
  Briefcase, DollarSign, BookOpen, CheckCircle2,
  Shield, Zap, Activity, ArrowUpRight, Scale,
  Plus, Info, Calendar
} from 'lucide-react';
import { CAREERS, STATE_STATS } from '../constants';
import { Career } from '../types';
import { motion } from 'motion/react';
import Navbar from '../components/landing/Navbar';
import Footer from '../components/landing/Footer';
import Reveal from '../components/landing/Reveal';

const STATES = [
  { name: "Alabama", abbr: "AL", salary: "$56,000", programs: 8, growth: "+14%" },
  { name: "Alaska", abbr: "AK", salary: "$72,000", programs: 2, growth: "+18%" },
  { name: "Arizona", abbr: "AZ", salary: "$63,000", programs: 12, growth: "+22%" },
  { name: "Arkansas", abbr: "AR", salary: "$54,000", programs: 6, growth: "+16%" },
  { name: "California", abbr: "CA", salary: "$78,000", programs: 38, growth: "+18%" },
  { name: "Colorado", abbr: "CO", salary: "$66,000", programs: 10, growth: "+20%" },
  { name: "Connecticut", abbr: "CT", salary: "$69,000", programs: 7, growth: "+12%" },
  { name: "Delaware", abbr: "DE", salary: "$64,000", programs: 3, growth: "+15%" },
  { name: "Florida", abbr: "FL", salary: "$62,000", programs: 34, growth: "+25%" },
  { name: "Georgia", abbr: "GA", salary: "$61,000", programs: 18, growth: "+21%" },
  { name: "Hawaii", abbr: "HI", salary: "$70,000", programs: 2, growth: "+14%" },
  { name: "Idaho", abbr: "ID", salary: "$58,000", programs: 4, growth: "+19%" },
  { name: "Illinois", abbr: "IL", salary: "$65,000", programs: 22, growth: "+15%" },
  { name: "Indiana", abbr: "IN", salary: "$60,000", programs: 14, growth: "+17%" },
  { name: "Iowa", abbr: "IA", salary: "$57,000", programs: 8, growth: "+16%" },
  { name: "Kansas", abbr: "KS", salary: "$56,000", programs: 7, growth: "+18%" },
  { name: "Kentucky", abbr: "KY", salary: "$57,000", programs: 10, growth: "+19%" },
  { name: "Louisiana", abbr: "LA", salary: "$58,000", programs: 9, growth: "+17%" },
  { name: "Maine", abbr: "ME", salary: "$61,000", programs: 3, growth: "+14%" },
  { name: "Maryland", abbr: "MD", salary: "$67,000", programs: 9, growth: "+16%" },
  { name: "Massachusetts", abbr: "MA", salary: "$72,000", programs: 11, growth: "+13%" },
  { name: "Michigan", abbr: "MI", salary: "$62,000", programs: 17, growth: "+16%" },
  { name: "Minnesota", abbr: "MN", salary: "$64,000", programs: 10, growth: "+15%" },
  { name: "Mississippi", abbr: "MS", salary: "$52,000", programs: 6, growth: "+20%" },
  { name: "Missouri", abbr: "MO", salary: "$58,000", programs: 13, growth: "+18%" },
  { name: "Montana", abbr: "MT", salary: "$59,000", programs: 3, growth: "+22%" },
  { name: "Nebraska", abbr: "NE", salary: "$57,000", programs: 5, growth: "+17%" },
  { name: "Nevada", abbr: "NV", salary: "$65,000", programs: 6, growth: "+24%" },
  { name: "New Hampshire", abbr: "NH", salary: "$63,000", programs: 3, growth: "+13%" },
  { name: "New Jersey", abbr: "NJ", salary: "$71,000", programs: 12, growth: "+14%" },
  { name: "New Mexico", abbr: "NM", salary: "$59,000", programs: 4, growth: "+21%" },
  { name: "New York", abbr: "NY", salary: "$74,000", programs: 28, growth: "+15%" },
  { name: "North Carolina", abbr: "NC", salary: "$60,000", programs: 19, growth: "+22%" },
  { name: "North Dakota", abbr: "ND", salary: "$58,000", programs: 3, growth: "+18%" },
  { name: "Ohio", abbr: "OH", salary: "$61,000", programs: 21, growth: "+16%" },
  { name: "Oklahoma", abbr: "OK", salary: "$57,000", programs: 9, growth: "+19%" },
  { name: "Oregon", abbr: "OR", salary: "$67,000", programs: 8, growth: "+20%" },
  { name: "Pennsylvania", abbr: "PA", salary: "$63,000", programs: 24, growth: "+15%" },
  { name: "Rhode Island", abbr: "RI", salary: "$66,000", programs: 3, growth: "+12%" },
  { name: "South Carolina", abbr: "SC", salary: "$58,000", programs: 10, growth: "+23%" },
  { name: "South Dakota", abbr: "SD", salary: "$55,000", programs: 3, growth: "+17%" },
  { name: "Tennessee", abbr: "TN", salary: "$59,000", programs: 14, growth: "+20%" },
  { name: "Texas", abbr: "TX", salary: "$68,500", programs: 42, growth: "+22%" },
  { name: "Utah", abbr: "UT", salary: "$61,000", programs: 7, growth: "+21%" },
  { name: "Vermont", abbr: "VT", salary: "$62,000", programs: 2, growth: "+13%" },
  { name: "Virginia", abbr: "VA", salary: "$64,000", programs: 16, growth: "+18%" },
  { name: "Washington", abbr: "WA", salary: "$70,000", programs: 14, growth: "+19%" },
  { name: "West Virginia", abbr: "WV", salary: "$53,000", programs: 5, growth: "+16%" },
  { name: "Wisconsin", abbr: "WI", salary: "$61,000", programs: 12, growth: "+15%" },
  { name: "Wyoming", abbr: "WY", salary: "$60,000", programs: 2, growth: "+18%" },
];

const POPULAR_STATES = ["California", "Texas", "Florida", "New York", "Pennsylvania", "Illinois", "Ohio", "Georgia"];
const STATE_ACCENTS = ["#0d9488", "#2563eb", "#7c3aed", "#d97706", "#0d9488", "#2563eb", "#7c3aed", "#d97706"];

function getStateAccent(stateName: string) {
  const idx = POPULAR_STATES.indexOf(stateName);
  return idx >= 0 ? STATE_ACCENTS[idx] : "#0d9488";
}

const WORK_ENVIRONMENTS = [
  {
    id: 'outpatient',
    name: 'Outpatient Clinic',
    icon: '🏢',
    accentColor: '#0d9488',
    stats: {
      pace: { label: 'Moderate–Fast', level: 3 },
      physical: { label: 'Moderate', level: 3 },
      schedule: 'Mon–Fri, 8am–6pm',
      salary: '$62k–$70k',
      stress: { label: 'Manageable', level: 2 }
    },
    timeline: [
      { time: '7:45 AM', label: 'Review patient list', tag: 'Admin', tagColor: '#6366f1', physical: 1, emotional: 2,
        description: "You scan today's 8 patients before anyone arrives. Mr. Rivera is post-op day 14 — he'll need extra time. This 15-minute window shapes your entire day.",
        note: "Most PTAs say this is when they feel most in control. Savour it." },
      { time: '9:00 AM', label: 'Post-surgical rehab', tag: 'High Intensity', tagColor: '#ef4444', physical: 4, emotional: 3,
        description: "Hands-on with a knee replacement patient. Guiding, supporting, correcting form. For 45 minutes you are entirely present with one person. There is lifting. There is repetition.",
        note: "This is the core of the job. It's physically demanding — your body adapts over months, not weeks." },
      { time: '11:00 AM', label: 'Orthopaedic assessment', tag: 'Clinical', tagColor: '#0ea5e9', physical: 2, emotional: 2,
        description: "New patient referral — shoulder impingement. You run the intake, assess range of motion, begin building their programme. Clinical detective work.",
        note: "New patient intakes are where your assessment skills grow fastest." },
      { time: '12:30 PM', label: 'Documentation', tag: 'Admin', tagColor: '#6366f1', physical: 1, emotional: 1,
        description: "Every session legally requires a progress note. On a smooth day, 30 minutes. On a busy one, it's still here at 6pm. Most PTAs spend 1–2 hours daily on this.",
        note: "The #1 cited frustration in PTA satisfaction surveys. Know it going in." },
      { time: '2:00 PM', label: 'Sports rehab — ACL', tag: 'Specialist', tagColor: '#8b5cf6', physical: 3, emotional: 4,
        description: "A 19-year-old athlete, 10 weeks post-surgery. She's frustrated with her progress. Clinical and motivational work in equal measure.",
        note: "Sports rehab patients are often your most demanding — and your most motivated." },
      { time: '4:30 PM', label: 'PT coordination', tag: 'Collaboration', tagColor: '#10b981', physical: 1, emotional: 2,
        description: "You update the supervising PT on three patients. Your daily observations carry clinical weight — in good teams, they genuinely shape treatment.",
        note: "The PT/PTA relationship varies enormously by workplace. In the best ones, your input changes outcomes." },
    ]
  },
  {
    id: 'hospital',
    name: 'Hospital',
    icon: '🏥',
    accentColor: '#2563eb',
    stats: {
      pace: { label: 'Fast', level: 4 },
      physical: { label: 'High', level: 4 },
      schedule: 'Rotating shifts, some weekends',
      salary: '$65k–$75k',
      stress: { label: 'High', level: 4 }
    },
    timeline: [
      { time: '7:00 AM', label: 'Shift handoff', tag: 'Handoff', tagColor: '#64748b', physical: 1, emotional: 3,
        description: "Incoming team briefs you on overnight changes. One patient deteriorated, one was cleared for discharge. Your morning plan just changed before it started.",
        note: "The ability to pivot fast is the core hospital skill. It isn't taught in programmes — it's built on the floor." },
      { time: '8:30 AM', label: 'Acute care rounds', tag: 'High Intensity', tagColor: '#ef4444', physical: 4, emotional: 4,
        description: "You move between wards. Some patients are days post-surgery, disoriented, in pain. You're assessing mobility, preventing deconditioning. The pace is unrelenting.",
        note: "Hospital PTAs consistently report the highest physical fatigue of any setting." },
      { time: '10:30 AM', label: 'Discharge planning', tag: 'Collaboration', tagColor: '#10b981', physical: 1, emotional: 3,
        description: "Coordinating with nurses, social work, the PT. Will this patient be safe at home? Your clinical assessment affects the decision directly.",
        note: "This is where you realise the PTA role has real clinical authority, not just execution." },
      { time: '1:00 PM', label: 'Neurological rehab', tag: 'Specialist', tagColor: '#8b5cf6', physical: 3, emotional: 5,
        description: "Working with a stroke recovery patient on motor skills. Progress is measured in millimetres. Some days there is none. This is the emotionally heaviest part of hospital work.",
        note: "Neuro patients are why some PTAs choose hospitals — and why others leave. Know which one you are." },
      { time: '3:00 PM', label: 'Emergency consult', tag: 'Urgent', tagColor: '#f97316', physical: 3, emotional: 3,
        description: "An unplanned referral from the ED. A fall victim needs mobility assessment before a treatment decision. You weren't expecting this. You adapt.",
        note: "Emergency consults happen most hospital weeks. Stressful — and often the most clinically interesting part of the day." },
      { time: '6:30 PM', label: 'Evening handoff', tag: 'Handoff', tagColor: '#64748b', physical: 1, emotional: 2,
        description: "You brief the incoming shift. One patient had a difficult afternoon. You stay 20 minutes late to make sure the note is complete.",
        note: "Hospital shifts often run over. Build this into how you think about the job." },
    ]
  },
  {
    id: 'homehealth',
    name: 'Home Health',
    icon: '🚗',
    accentColor: '#7c3aed',
    stats: {
      pace: { label: 'Self-directed', level: 2 },
      physical: { label: 'Low–Moderate', level: 2 },
      schedule: 'Flexible, some evenings',
      salary: '$68k–$78k',
      stress: { label: 'Variable', level: 3 }
    },
    timeline: [
      { time: '8:30 AM', label: 'Route planning', tag: 'Admin', tagColor: '#6366f1', physical: 1, emotional: 1,
        description: "Six patients across a 40-mile radius. You plan the order by geography and clinical priority. You'll spend 90 minutes driving today — that's your commute and your thinking time.",
        note: "Home health attracts people who like autonomy. The driving is the price of it." },
      { time: '9:30 AM', label: 'Fall prevention visit', tag: 'Safety', tagColor: '#f97316', physical: 2, emotional: 3,
        description: "An 87-year-old man, living alone. His balance is poor. You treat him and quietly note three home hazards to flag to the care coordinator. The clinical and the social overlap constantly.",
        note: "Home health makes you a whole-person clinician faster than any other setting." },
      { time: '11:15 AM', label: 'Post-surgical home visit', tag: 'Rehab', tagColor: '#3b82f6', physical: 3, emotional: 2,
        description: "Three weeks post knee replacement, doing well. But her apartment has no lift and she's on the fourth floor. Context shapes treatment in ways no classroom prepares you for.",
        note: "Improvisation is a core home health skill. You don't have clinic equipment — you have what's there." },
      { time: '1:00 PM', label: 'Lunch — in your car', tag: 'Reality', tagColor: '#64748b', physical: 1, emotional: 2,
        description: "This is the reality. You eat between visits. You're autonomous, but you're also alone. Some PTAs love this after years in busy clinics. Some find it isolating within months.",
        note: "Ask yourself honestly: do you thrive alone, or do you thrive in a team? This job tests that answer daily." },
      { time: '2:00 PM', label: 'Complex Parkinson\'s visit', tag: 'Complex', tagColor: '#ec4899', physical: 2, emotional: 5,
        description: "A patient with Parkinson's and an exhausted part-time carer who is scared. You're doing therapy and informal carer support simultaneously.",
        note: "Complex home visits are the most clinically demanding sessions in any setting. And often the most meaningful." },
      { time: '4:30 PM', label: 'Mobile documentation', tag: 'Admin', tagColor: '#6366f1', physical: 1, emotional: 1,
        description: "You park outside your last patient's house and complete your notes before driving home. The flexibility is real. So is the self-discipline it requires.",
        note: "PTAs who struggle in home health often cite documentation discipline, not clinical skill, as the issue." },
    ]
  }
];

const levelColor = (value: number) => {
  if (value >= 5) return "#ef4444";
  if (value >= 3) return "#eab308";
  return "#22c55e";
};

const DemandPips = ({ value, max = 5 }: { value: number; max?: number }) => {
  const color = levelColor(value);
  return (
    <div className="flex gap-1">
      {Array.from({ length: max }).map((_, i) => (
        <div key={i} className="w-5 h-1.5 rounded-full transition-colors" style={{
          background: i < value ? color : "#e2e8f0"
        }} />
      ))}
    </div>
  );
};

const StatPips = ({ value, max = 5 }: { value: number; max?: number }) => {
  const color = levelColor(value);
  return (
    <div className="flex gap-1 mt-2">
      {Array.from({ length: max }).map((_, i) => (
        <div key={i} className="flex-1 h-1 rounded-full" style={{
          background: i < value ? color : "#e2e8f0",
        }} />
      ))}
    </div>
  );
};


const STEPS = [
  {
    id: "highschool",
    icon: "🎓",
    label: "High School Graduation",
    sublabel: "Where it starts",
    duration: "Ongoing",
    cost: "Free",
    color: "#6366f1",
    description: "Before you can apply to an accredited PTA programme, you'll need a high school diploma or GED — plus solid grades in Biology and Chemistry. These aren't just boxes to tick. The clinical science you'll encounter in year one builds directly on them.",
    details: [
      { label: "Key subjects", value: "Biology, Chemistry, Anatomy basics" },
      { label: "Minimum GPA", value: "Most programmes require 2.5+" },
      { label: "Recommended", value: "Volunteer or shadow a PTA if possible" },
    ],
    note: "Even a few hours shadowing a working PTA can change your application from 'generic' to 'committed'."
  },
  {
    id: "prerequisites",
    icon: "📚",
    label: "Prerequisites",
    sublabel: "The Foundation",
    duration: "6-12 Months",
    cost: "$1k - $3k",
    color: "#0ea5e9",
    description: "Most programs require a set of core classes before you can even apply. This usually includes Anatomy & Physiology, Psychology, and Medical Terminology. Doing these at a community college first is the smartest way to keep your total debt low.",
    details: [
      { label: "Core classes", value: "A&P I & II, Medical Terminology" },
      { label: "Strategy", value: "Take these at community college" },
      { label: "Focus", value: "A's in A&P are critical for admission" },
    ],
    note: "Admission is competitive. Your grades in these specific classes often carry more weight than your overall GPA."
  },
  {
    id: "pta-program",
    icon: "🏥",
    label: "PTA Program",
    sublabel: "The Core Training",
    duration: "18-24 Months",
    cost: "$8k - $25k",
    color: "#10b981",
    description: "This is the intensive part. You'll combine classroom theory with hundreds of hours of supervised clinical rotations in hospitals and clinics. You aren't just learning from books; you're treating real patients under supervision.",
    details: [
      { label: "Structure", value: "Classroom + Clinical Rotations" },
      { label: "Clinical hours", value: "Typically 500-700 hours" },
      { label: "Accreditation", value: "Must be CAPTE-accredited" },
    ],
    note: "This is a full-time commitment. Most students find it difficult to work more than 10-15 hours a week during the program."
  },
  {
    id: "licensing",
    icon: "⚖️",
    label: "NPTE & Licensing",
    sublabel: "The Final Hurdle",
    duration: "2-4 Months",
    cost: "$600 - $1k",
    color: "#f59e0b",
    description: "After graduation, you must pass the National Physical Therapy Exam (NPTE). It's a rigorous 200-question test that ensures you're safe to practice. Once you pass and meet your state's specific requirements, you're officially a Licensed PTA.",
    details: [
      { label: "The Exam", value: "NPTE-PTA (administered by FSBPT)" },
      { label: "Pass rate", value: "National average is ~85%" },
      { label: "State license", value: "Required in all 50 states" },
    ],
    note: "Many employers will hire you 'pending licensure,' meaning you can start working as soon as you graduate while you wait for your exam date."
  },
  {
    id: "employment",
    icon: "💰",
    label: "First Paycheck",
    sublabel: "The Reward",
    duration: "Immediate",
    cost: "$64,000+",
    costLabel: "Entry Salary",
    color: "#ec4899",
    description: "With license in hand, you're ready for the workforce. Most PTAs find employment within 3 months of graduation. You'll start with a median salary that's significantly higher than the national average for associate degree holders.",
    details: [
      { label: "Median Start", value: "$58,000 - $64,000" },
      { label: "Job Outlook", value: "Much faster than average" },
      { label: "ROI", value: "Debt-to-income ratio is excellent" },
    ],
    note: "Your first job doesn't have to be your forever job. Many PTAs switch settings (e.g., from Hospital to Home Health) after their first year."
  }
];

const PathwayTimeline = () => {
  const [expandedStep, setExpandedStep] = useState<string | null>(null);

  return (
    <section className="px-6 md:px-12 py-24 bg-bg-main">
      <div className="max-w-3xl mx-auto w-full">
        <Reveal className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-8 bg-brand-teal" />
            <span className="text-[11px] font-bold text-brand-teal uppercase tracking-[0.2em]">Your Pathway</span>
            <div className="h-px w-8 bg-brand-teal" />
          </div>
          <h2 className="text-[36px] md:text-[52px] font-extrabold text-navy tracking-tight leading-[1.05] mb-6">
            From Today to First Paycheck.
          </h2>
          <p className="text-lg text-text-mid max-w-2xl mx-auto">
            Four steps. The real time, real cost, and what each one actually involves.
          </p>
        </Reveal>

        <div className="relative space-y-4">
          {/* Vertical line */}
          <div className="absolute left-[38px] top-10 bottom-10 w-0.5 bg-brand-blue/10 z-0 hidden md:block" />

          {STEPS.map((step, i) => {
            const isExpanded = expandedStep === step.id;
            return (
              <div key={step.id} className="relative z-10">
                <button
                  onClick={() => setExpandedStep(isExpanded ? null : step.id)}
                  className={`w-full bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-brand-blue/5 flex flex-col md:flex-row md:items-center gap-6 text-left transition-all hover:shadow-md group ${
                    isExpanded ? 'ring-2 ring-brand-blue/10 shadow-lg' : ''
                  }`}
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-12 h-12 rounded-xl bg-brand-blue/5 flex items-center justify-center text-xl shrink-0 group-hover:scale-110 transition-transform">
                      {step.icon}
                    </div>
                    <div>
                      <div className="flex flex-col md:flex-row md:items-center gap-x-2">
                        <span className="text-lg font-extrabold text-navy">{i + 1}. {step.label}</span>
                        <span className="text-[11px] font-bold text-text-light uppercase tracking-wider">{step.sublabel}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="bg-bg-main/50 px-4 py-2 rounded-xl border border-brand-blue/5 text-center min-w-[100px]">
                      <div className="text-[9px] font-bold text-text-light uppercase tracking-widest mb-0.5">Duration</div>
                      <div className="text-[13px] font-extrabold text-navy">{step.duration}</div>
                    </div>
                    <div className={`px-4 py-2 rounded-xl border text-center min-w-[100px] ${
                      step.costLabel === 'Entry Salary' ? 'bg-emerald-50 border-emerald-100' : 'bg-bg-main/50 border-brand-blue/5'
                    }`}>
                      <div className={`text-[9px] font-bold uppercase tracking-widest mb-0.5 ${
                        step.costLabel === 'Entry Salary' ? 'text-emerald-600' : 'text-text-light'
                      }`}>
                        {step.costLabel || 'Cost'}
                      </div>
                      <div className={`text-[13px] font-extrabold ${
                        step.costLabel === 'Entry Salary' ? 'text-emerald-600' : 'text-navy'
                      }`}>
                        {step.cost}
                      </div>
                    </div>
                    <ChevronRight 
                      size={16} 
                      className={`text-text-light transition-transform duration-300 ${isExpanded ? 'rotate-90' : ''}`} 
                    />
                  </div>
                </button>

                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="overflow-hidden"
                  >
                    <div className="bg-white/50 border-x border-b border-brand-blue/5 rounded-b-2xl p-6 md:p-8 pt-4 mx-4 space-y-6">
                      <p className="text-sm text-text-mid leading-relaxed">
                        {step.description}
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          {step.details.map((detail, idx) => (
                            <div key={idx} className="flex items-center justify-between p-3 bg-white rounded-xl border border-brand-blue/5">
                              <span className="text-[10px] font-bold text-text-mid uppercase tracking-wider">{detail.label}</span>
                              <span className="text-[11px] font-extrabold text-navy">{detail.value}</span>
                            </div>
                          ))}
                        </div>
                        <div className="bg-amber-50 rounded-2xl p-5 border border-amber-100">
                          <div className="flex items-center gap-2 text-amber-900 font-bold text-[10px] uppercase tracking-widest mb-2">
                            <Zap size={14} />
                            Insider Note
                          </div>
                          <p className="text-xs text-amber-900/80 leading-relaxed font-medium italic">
                            "{step.note}"
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default function CareerReport() {
  const { id } = useParams();
  const career = CAREERS.find(c => c.id === id) || CAREERS[0];

  // Diagnostic Tool State
  const [diagnostic, setDiagnostic] = useState({
    // Pillar 1: Commitment
    fastEntry: 70,
    lowDebt: 60,
    studyDuration: 80,
    licensingExam: 50,
    // Pillar 2: Skill
    physicalActivity: 90,
    patientInteraction: 80,
    detailStructure: 70,
    teamWork: 80,
    // Pillar 3: Economic
    salaryGrowth: 60,
    jobSecurity: 90,
    geoFlexibility: 70,
    earningCeiling: 50
  });

  const alignmentData = useMemo(() => {
    const meta = career.metadata;
    
    // Helper to calculate alignment (0-100)
    const calc = (userVal: number, careerVal: number) => {
      const normalizedCareer = careerVal * 20; // 1-5 to 0-100
      const diff = Math.abs(userVal - normalizedCareer);
      return Math.max(0, 100 - diff);
    };

    // Helper for inverted metrics (e.g. high fastEntry wants low duration)
    const calcInverted = (userVal: number, careerVal: number, max: number) => {
      const normalizedCareer = 100 - (careerVal / max * 100);
      const diff = Math.abs(userVal - normalizedCareer);
      return Math.max(0, 100 - diff);
    };

    const pillar1 = (
      calcInverted(diagnostic.fastEntry, meta.studyDurationMonths, 36) +
      calcInverted(diagnostic.lowDebt, meta.tuitionMedian, 50000) +
      calc(diagnostic.studyDuration, (meta.studyDurationMonths / 36) * 5) +
      calc(diagnostic.licensingExam, 6 - meta.licensingDifficulty)
    ) / 4;

    const pillar2 = (
      calc(diagnostic.physicalActivity, meta.physicalDemand) +
      calc(diagnostic.patientInteraction, meta.patientInteraction) +
      calc(diagnostic.detailStructure, meta.detailOrientation) +
      calc(diagnostic.teamWork, meta.teamEnvironment)
    ) / 4;

    const pillar3 = (
      calc(diagnostic.salaryGrowth, (meta.growthRate / 25) * 5) +
      calc(diagnostic.jobSecurity, meta.jobSecurity) +
      calc(diagnostic.geoFlexibility, meta.geoFlexibility) +
      calc(diagnostic.earningCeiling, meta.earningCeiling)
    ) / 4;

    const overall = (pillar1 + pillar2 + pillar3) / 3;

    return {
      pillar1: Math.round(pillar1),
      pillar2: Math.round(pillar2),
      pillar3: Math.round(pillar3),
      overall: Math.round(overall)
    };
  }, [diagnostic, career]);

  const handleDiagnosticChange = (key: string, value: number) => {
    setDiagnostic(prev => ({ ...prev, [key]: value }));
  };

  const [activeTimelineItem, setActiveTimelineItem] = useState<number | null>(0);
  const [activeEnv, setActiveEnv] = useState(0);
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 3;
  const [sortConfig, setSortConfig] = useState<{ key: keyof Career | 'roiPayback'; direction: 'asc' | 'desc' }>({
    key: 'medianSalary',
    direction: 'desc'
  });

  // FindYourState logic
  const [stateQuery, setStateQuery] = useState("");
  const [stateFocused, setStateFocused] = useState(false);
  const [selectedState, setSelectedState] = useState<any>(null);
  const stateInputRef = useRef<HTMLInputElement>(null);

  const filteredStates = stateQuery.length > 0
    ? STATES.filter(s => s.name.toLowerCase().startsWith(stateQuery.toLowerCase()))
    : [];

  const popularStatesList = STATES.filter(s => POPULAR_STATES.includes(s.name));
  const showStateDropdown = stateFocused && stateQuery.length > 0 && filteredStates.length > 0;

  function handleStateSelect(state: any) {
    setSelectedState(state);
    setStateQuery("");
    setStateFocused(false);
  }

  function handleStateClear() {
    setSelectedState(null);
    setStateQuery("");
    setTimeout(() => stateInputRef.current?.focus(), 50);
  }

  const stateAccent = selectedState ? getStateAccent(selectedState.name) : "#0d9488";

  const [showEmailPrompt, setShowEmailPrompt] = useState(false);
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleViewTop3 = () => {
    setShowEmailPrompt(true);
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />
      
      {/* Career Hero Section - Snapshot Panel */}
      <section className="relative pt-[140px] pb-20 px-6 md:px-12 overflow-hidden bg-white">
        {/* Background Gradients */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_30%,rgba(42,122,191,0.08)_0%,transparent_70%),radial-gradient(ellipse_40%_60%_at_90%_80%,rgba(14,158,140,0.07)_0%,transparent_60%)]" />
        </div>

        <div className="max-w-4xl mx-auto w-full relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-center gap-2 text-[11px] font-bold text-brand-blue uppercase tracking-[2px] mb-6">
              <Link to="/" className="hover:text-brand-teal transition-colors no-underline text-brand-blue">Intelligence Home</Link>
              <ChevronRight size={12} />
              <span>Career Intelligence Report</span>
            </div>

            <h1 className="text-[48px] md:text-[64px] font-extrabold leading-[1.05] tracking-[-2px] text-navy mb-8">
              {career.name}<br />
              <em className="italic font-serif bg-linear-to-br from-brand-blue to-brand-teal bg-clip-text text-transparent not-italic">Career Intelligence.</em>
            </h1>

            <div className="bg-white/50 backdrop-blur-sm border border-brand-blue/10 rounded-3xl p-8 shadow-xl mb-10 text-left">
              <h3 className="text-sm font-bold text-brand-blue uppercase tracking-widest mb-6 flex items-center gap-2">
                <Shield size={16} />
                {career.id.toUpperCase()} Career Snapshot
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
                {[
                  { label: 'Median U.S. Salary', value: `$${career.medianSalary.toLocaleString()}`, icon: DollarSign },
                  { label: '10-Year Growth', value: `+${career.growth}%`, icon: TrendingUp },
                  { label: 'Typical Program Length', value: career.programLength, icon: Clock },
                  { label: 'Licensing Required', value: career.licensingRequired ? 'Yes (All 50 states)' : 'No', icon: Award },
                  { label: 'Accredited Programs', value: career.accreditedPrograms, icon: BookOpen },
                  { label: 'Competitiveness Tier', value: career.competitivenessTier, icon: Scale },
                  { label: 'ROI Payback', value: `${career.roiPayback} months`, icon: Zap },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-brand-blue/5 flex items-center justify-center text-brand-blue">
                      <item.icon size={14} />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-text-light uppercase tracking-wider">{item.label}</div>
                      <div className="text-base font-extrabold text-navy">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              {/* Buttons removed per user request */}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Diagnostic Tool Section */}
      <section className="px-6 md:px-12 py-24 bg-bg-main relative overflow-hidden">
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[1.5px] uppercase text-brand-teal mb-3.5">
                <div className="w-[18px] h-0.5 bg-brand-teal rounded-sm" />
                Career Alignment Tool
              </div>
              <h2 className="text-[36px] md:text-[48px] font-extrabold text-navy tracking-tight leading-[1.1] mb-6">
                Is {career.id.toUpperCase()} Right For You?
              </h2>
              <p className="text-lg text-text-mid mb-10 leading-relaxed">
                Use our diagnostic tool to see how well {career.name} aligns with your personal priorities. This is an analytical fit assessment, not a personality quiz.
              </p>

              <div className="space-y-12">
                {/* Progress Indicator */}
                <div className="flex items-center gap-4 mb-8">
                  {[1, 2, 3].map((step) => (
                    <div key={step} className="flex-1 h-1.5 rounded-full overflow-hidden bg-bg-main">
                      <div 
                        className={`h-full transition-all duration-500 ${
                          step <= currentStep ? 'bg-brand-teal' : 'bg-transparent'
                        }`} 
                      />
                    </div>
                  ))}
                  <span className="text-[10px] font-bold text-text-light uppercase tracking-widest whitespace-nowrap">
                    Step {currentStep} of {totalSteps}
                  </span>
                </div>

                {/* Pillar 1: Commitment */}
                {currentStep === 1 && (
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6"
                  >
                    <h4 className="text-xs font-bold text-brand-blue uppercase tracking-widest flex items-center gap-2">
                      <Clock size={14} />
                      Pillar 1: Commitment & Investment
                    </h4>
                    <div className="space-y-6">
                      {[
                        { key: 'fastEntry', label: 'Fast Entry', icon: Zap },
                        { key: 'lowDebt', label: 'Low Debt', icon: DollarSign },
                        { key: 'studyDuration', label: 'Study Duration', icon: Calendar },
                        { key: 'licensingExam', label: 'Licensing Exam', icon: Award },
                      ].map((item) => (
                        <div key={item.key} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-1.5 text-navy font-bold text-[13px]">
                              <item.icon size={14} className="text-brand-blue" />
                              {item.label}
                            </div>
                            <span className="text-[10px] font-bold text-brand-blue">
                              {diagnostic[item.key as keyof typeof diagnostic]}%
                            </span>
                          </div>
                          <input 
                            type="range" 
                            min="0" 
                            max="100" 
                            value={diagnostic[item.key as keyof typeof diagnostic]}
                            onChange={(e) => handleDiagnosticChange(item.key, parseInt(e.target.value))}
                            className="w-full h-1.5 bg-white rounded-lg appearance-none cursor-pointer accent-brand-blue border border-brand-blue/10"
                          />
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Pillar 2: Skill */}
                {currentStep === 2 && (
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6"
                  >
                    <h4 className="text-xs font-bold text-brand-teal uppercase tracking-widest flex items-center gap-2">
                      <Activity size={14} />
                      Pillar 2: Skill & Work Style
                    </h4>
                    <div className="space-y-6">
                      {[
                        { key: 'physicalActivity', label: 'Physical Activity', icon: Activity },
                        { key: 'patientInteraction', label: 'Patient Interaction', icon: Info },
                        { key: 'detailStructure', label: 'Detail & Structure', icon: Shield },
                        { key: 'teamWork', label: 'Team Environment', icon: Plus },
                      ].map((item) => (
                        <div key={item.key} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-1.5 text-navy font-bold text-[13px]">
                              <item.icon size={14} className="text-brand-teal" />
                              {item.label}
                            </div>
                            <span className="text-[10px] font-bold text-brand-teal">
                              {diagnostic[item.key as keyof typeof diagnostic]}%
                            </span>
                          </div>
                          <input 
                            type="range" 
                            min="0" 
                            max="100" 
                            value={diagnostic[item.key as keyof typeof diagnostic]}
                            onChange={(e) => handleDiagnosticChange(item.key, parseInt(e.target.value))}
                            className="w-full h-1.5 bg-white rounded-lg appearance-none cursor-pointer accent-brand-teal border border-brand-teal/10"
                          />
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Pillar 3: Economic */}
                {currentStep === 3 && (
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6"
                  >
                    <h4 className="text-xs font-bold text-brand-purple uppercase tracking-widest flex items-center gap-2">
                      <TrendingUp size={14} />
                      Pillar 3: Economic & Stability
                    </h4>
                    <div className="space-y-6">
                      {[
                        { key: 'salaryGrowth', label: 'Salary Growth', icon: TrendingUp },
                        { key: 'jobSecurity', label: 'Job Security', icon: Shield },
                        { key: 'geoFlexibility', label: 'Geo Flexibility', icon: MapPin },
                        { key: 'earningCeiling', label: 'Earning Ceiling', icon: DollarSign },
                      ].map((item) => (
                        <div key={item.key} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-1.5 text-navy font-bold text-[13px]">
                              <item.icon size={14} className="text-brand-purple" />
                              {item.label}
                            </div>
                            <span className="text-[10px] font-bold text-brand-purple">
                              {diagnostic[item.key as keyof typeof diagnostic]}%
                            </span>
                          </div>
                          <input 
                            type="range" 
                            min="0" 
                            max="100" 
                            value={diagnostic[item.key as keyof typeof diagnostic]}
                            onChange={(e) => handleDiagnosticChange(item.key, parseInt(e.target.value))}
                            className="w-full h-1.5 bg-white rounded-lg appearance-none cursor-pointer accent-brand-purple border border-brand-purple/10"
                          />
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Navigation Buttons */}
                <div className="flex items-center justify-between pt-6 border-t border-brand-blue/5">
                  <button 
                    onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))}
                    disabled={currentStep === 1}
                    className={`flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest transition-colors ${
                      currentStep === 1 ? 'text-text-light cursor-not-allowed' : 'text-brand-blue hover:text-brand-teal'
                    }`}
                  >
                    <ChevronRight size={14} className="rotate-180" />
                    Back
                  </button>
                  <button 
                    onClick={() => setCurrentStep(prev => Math.min(totalSteps, prev + 1))}
                    className={`flex items-center gap-2 text-navy hover:text-brand-blue transition-colors text-[11px] font-bold uppercase tracking-widest ${
                      currentStep === totalSteps ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                    disabled={currentStep === totalSteps}
                  >
                    {currentStep === totalSteps ? 'Final Step' : 'Next Step'}
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </Reveal>

            <Reveal delay="0.2">
              <div className="bg-white border border-brand-blue/10 rounded-[40px] p-10 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-linear-to-r from-brand-blue via-brand-teal to-brand-purple" />
                
                <div className="mb-10">
                  <div className="text-[11px] font-bold text-text-light uppercase tracking-widest mb-6">Alignment Analysis</div>
                  
                  <div className="flex flex-col items-center">
                    <div className="relative inline-block mb-8">
                      <svg className="w-40 h-40 transform -rotate-90">
                        <circle cx="80" cy="80" r="72" stroke="currentColor" strokeWidth="10" fill="transparent" className="text-bg-main" />
                        <circle
                          cx="80"
                          cy="80"
                          r="72"
                          stroke="currentColor"
                          strokeWidth="10"
                          fill="transparent"
                          strokeDasharray={452.39}
                          strokeDashoffset={452.39 - (452.39 * alignmentData.overall) / 100}
                          strokeLinecap="round"
                          className="text-brand-teal transition-all duration-1000 ease-out"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-4xl font-extrabold text-navy">{alignmentData.overall}%</span>
                        <span className="text-[9px] font-bold text-text-light uppercase tracking-widest mt-1">Overall Fit</span>
                      </div>
                    </div>

                    <div className="w-full space-y-4">
                      {[
                        { label: 'Commitment Fit', score: alignmentData.pillar1, color: 'bg-brand-blue' },
                        { label: 'Skill Fit', score: alignmentData.pillar2, color: 'bg-brand-teal' },
                        { label: 'Economic Fit', score: alignmentData.pillar3, color: 'bg-brand-purple' },
                      ].map((pillar) => (
                        <div key={pillar.label} className="space-y-1.5">
                          <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider">
                            <span className="text-text-mid">{pillar.label}</span>
                            <span className="text-navy">{pillar.score}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-bg-main rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${pillar.score}%` }}
                              className={`h-full ${pillar.color}`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-bg-main rounded-2xl p-6 border border-brand-blue/5 text-left">
                    <h4 className="text-navy font-bold text-sm mb-4 flex items-center gap-2">
                      <Shield size={16} className="text-brand-teal" />
                      Analytical Alignment Summary
                    </h4>
                    <ul className="space-y-3">
                      {[
                        { 
                          condition: alignmentData.pillar1 > 70, 
                          text: `Short program duration (${career.programLength}) aligns with your entry speed priority.` 
                        },
                        { 
                          condition: alignmentData.pillar3 > 70, 
                          text: `Strong projected growth (+${career.growth}%) supports your job security requirements.` 
                        },
                        { 
                          condition: alignmentData.pillar2 > 70, 
                          text: `Clinical work environment matches your physical and team preferences.` 
                        }
                      ].filter(item => item.condition).map((item, i) => (
                        <li key={i} className="flex gap-2 text-xs text-text-mid leading-relaxed">
                          <div className="mt-1.5 w-1 h-1 rounded-full bg-brand-teal shrink-0" />
                          {item.text}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {!showEmailPrompt ? (
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={handleViewTop3}
                        className="flex-1 bg-navy text-white py-4 rounded-xl font-bold text-[11px] uppercase tracking-widest hover:bg-brand-blue transition-all shadow-lg flex items-center justify-center gap-2 group"
                      >
                        View Top 3 Aligned Careers
                        <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                      <button className="w-14 h-14 bg-white border border-brand-blue/10 text-navy rounded-xl flex items-center justify-center hover:bg-brand-blue/5 transition-all shadow-sm group shrink-0" title="Add to Dashboard">
                        <Plus size={24} className="group-hover:rotate-90 transition-transform" />
                      </button>
                    </div>
                  ) : (
                    <motion.form 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      onSubmit={handleEmailSubmit}
                      className="space-y-3"
                    >
                      <div className="text-[10px] font-bold text-brand-blue uppercase tracking-widest text-center mb-1">Enter your email to see your matches</div>
                      <input 
                        type="email" 
                        required
                        placeholder="your@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-brand-blue/10 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 text-sm"
                      />
                      <button 
                        type="submit"
                        className="w-full bg-brand-teal text-white py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-brand-blue transition-all shadow-lg"
                      >
                        View My Matches
                      </button>
                      <button 
                        type="button"
                        onClick={() => setShowEmailPrompt(false)}
                        className="w-full text-[10px] font-bold text-text-light uppercase tracking-widest hover:text-navy transition-colors"
                      >
                        Cancel
                      </button>
                    </motion.form>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Work Reality Module */}
      <section className="px-6 md:px-12 py-24 bg-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <Reveal className="text-center mb-16">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[1.5px] uppercase text-brand-teal mb-3.5">
              <div className="w-[18px] h-0.5 bg-brand-teal rounded-sm" />
              Work Environment Explorer
            </div>
            <h2 className="text-[34px] md:text-[48px] font-extrabold text-navy tracking-tight leading-[1.1] mb-6">
              "PTA" Isn't One Job.
            </h2>
            <p className="text-lg text-text-mid max-w-2xl mx-auto">
              Where you work changes everything — salary, pace, stress, and what your Tuesday actually looks like.
            </p>
          </Reveal>

          <div className="space-y-6">
            {/* Environment tabs */}
            <div className="flex flex-wrap gap-2">
              {WORK_ENVIRONMENTS.map((env, i) => {
                const isActive = activeEnv === i;
                return (
                  <button
                    key={i}
                    onClick={() => {
                      setActiveEnv(i);
                      setActiveTimelineItem(0);
                    }}
                    className={`flex-1 min-w-[120px] p-4 rounded-2xl border-2 transition-all text-center group ${
                      isActive 
                        ? 'bg-white shadow-lg' 
                        : 'bg-bg-main border-transparent hover:border-brand-blue/10'
                    }`}
                    style={{ borderColor: isActive ? env.accentColor : 'transparent' }}
                  >
                    <div className="text-2xl mb-2">{env.icon}</div>
                    <div className={`text-xs font-bold uppercase tracking-wider transition-colors ${
                      isActive ? '' : 'text-text-mid group-hover:text-navy'
                    }`} style={{ color: isActive ? env.accentColor : undefined }}>
                      {env.name}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Main card */}
            <Reveal delay="0.1">
              <div className="bg-white rounded-[32px] overflow-hidden shadow-2xl border border-brand-blue/5">
                {/* Header */}
                <div className="bg-bg-main/50 border-bottom border-brand-blue/5 p-8 md:p-10">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 mb-10">
                    <div>
                      <div className="text-[10px] font-bold text-text-light uppercase tracking-widest mb-2">Work Setting</div>
                      <div className="text-2xl font-extrabold text-navy flex items-center gap-3">
                        <span>{WORK_ENVIRONMENTS[activeEnv].icon}</span>
                        {WORK_ENVIRONMENTS[activeEnv].name}
                      </div>
                      <div className="text-sm text-text-mid mt-2 font-medium">
                        {WORK_ENVIRONMENTS[activeEnv].stats.schedule}
                      </div>
                    </div>

                    <div className="bg-white border border-brand-blue/10 rounded-2xl p-5 text-right shadow-sm" style={{ borderColor: `${WORK_ENVIRONMENTS[activeEnv].accentColor}30` }}>
                      <div className="text-2xl font-extrabold tracking-tight" style={{ color: WORK_ENVIRONMENTS[activeEnv].accentColor }}>
                        {WORK_ENVIRONMENTS[activeEnv].stats.salary}
                      </div>
                      <div className="text-[10px] font-bold text-text-light uppercase tracking-widest mt-1">Typical salary range</div>
                      <Link to={`/salary/${id}`} className="inline-flex items-center gap-1 text-[9px] font-bold text-brand-blue uppercase tracking-widest mt-3 hover:text-brand-teal transition-colors">
                        Full Salary Report <ArrowUpRight size={10} />
                      </Link>
                    </div>
                  </div>

                  {/* Stat strip */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      { label: '⚡ Pace', value: WORK_ENVIRONMENTS[activeEnv].stats.pace.label, level: WORK_ENVIRONMENTS[activeEnv].stats.pace.level },
                      { label: '💪 Physical', value: WORK_ENVIRONMENTS[activeEnv].stats.physical.label, level: WORK_ENVIRONMENTS[activeEnv].stats.physical.level },
                      { label: '🧠 Stress', value: WORK_ENVIRONMENTS[activeEnv].stats.stress.label, level: WORK_ENVIRONMENTS[activeEnv].stats.stress.level }
                    ].map((stat) => (
                      <div key={stat.label} className="bg-white p-4 rounded-xl border border-brand-blue/5 shadow-sm">
                        <div className="text-[10px] font-bold text-text-light uppercase tracking-widest mb-1">{stat.label}</div>
                        <div className="text-sm font-extrabold text-navy">{stat.value}</div>
                        <StatPips value={stat.level} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Timeline Section */}
                <div className="p-8 md:p-10">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-5 h-0.5" style={{ backgroundColor: WORK_ENVIRONMENTS[activeEnv].accentColor }} />
                    <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: WORK_ENVIRONMENTS[activeEnv].accentColor }}>
                      Workday Timeline — click to explore
                    </span>
                  </div>

                  <div className="relative">
                    {/* Vertical line */}
                    <div 
                      className="absolute left-[11px] top-2 bottom-2 w-0.5 z-0" 
                      style={{ background: `linear-gradient(to bottom, ${WORK_ENVIRONMENTS[activeEnv].accentColor}50, ${WORK_ENVIRONMENTS[activeEnv].accentColor}05)` }}
                    />

                    <div className="space-y-2">
                      {WORK_ENVIRONMENTS[activeEnv].timeline.map((item, i) => {
                        const isOpen = activeTimelineItem === i;
                        return (
                          <div 
                            key={i}
                            onClick={() => setActiveTimelineItem(isOpen ? null : i)}
                            className={`relative z-10 rounded-2xl transition-all cursor-pointer border ${
                              isOpen ? 'bg-bg-main border-brand-blue/10 shadow-sm' : 'border-transparent hover:bg-bg-main/50'
                            }`}
                          >
                            <div className="flex items-start gap-4 p-4">
                              {/* Dot */}
                              <div className="mt-1.5 shrink-0 flex items-center justify-center">
                                <div 
                                  className={`w-2.5 h-2.5 rounded-full border-2 transition-all ${
                                    isOpen ? 'scale-110' : ''
                                  }`}
                                  style={{ 
                                    backgroundColor: isOpen ? WORK_ENVIRONMENTS[activeEnv].accentColor : 'white',
                                    borderColor: isOpen ? WORK_ENVIRONMENTS[activeEnv].accentColor : '#cbd5e1',
                                    boxShadow: isOpen ? `0 0 0 4px ${WORK_ENVIRONMENTS[activeEnv].accentColor}18` : 'none'
                                  }}
                                />
                              </div>

                              <div className="flex-1 min-w-0">
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                                  <span className="text-[11px] font-bold text-text-light tabular-nums w-14">{item.time}</span>
                                  <span className={`text-sm font-bold transition-colors ${isOpen ? 'text-navy' : 'text-text-mid'}`} style={{ color: isOpen ? WORK_ENVIRONMENTS[activeEnv].accentColor : undefined }}>
                                    {item.label}
                                  </span>
                                  <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider border" style={{ 
                                    backgroundColor: `${item.tagColor}15`,
                                    color: item.tagColor,
                                    borderColor: `${item.tagColor}25`
                                  }}>
                                    {item.tag}
                                  </span>
                                </div>

                                {isOpen && (
                                  <motion.div 
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    className="mt-4 space-y-5 overflow-hidden"
                                  >
                                    <p className="text-sm text-text-mid leading-relaxed">
                                      {item.description}
                                    </p>

                                    <div className="flex flex-wrap gap-8">
                                      <div>
                                        <div className="text-[9px] font-bold text-text-light uppercase tracking-widest mb-1.5">Physical Demand</div>
                                        <DemandPips value={item.physical} />
                                      </div>
                                      <div>
                                        <div className="text-[9px] font-bold text-text-light uppercase tracking-widest mb-1.5">Emotional Demand</div>
                                        <DemandPips value={item.emotional} />
                                      </div>
                                    </div>

                                    <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex gap-3 items-start">
                                      <span className="text-lg">💡</span>
                                      <p className="text-xs text-amber-900 leading-relaxed font-medium">
                                        {item.note}
                                      </p>
                                    </div>
                                  </motion.div>
                                )}
                              </div>

                              <div className={`mt-1.5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                                <ChevronRight size={14} className="text-text-light rotate-90" />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <PathwayTimeline />

      {/* Analysis Grid - State Data */}
      <section className="px-6 md:px-12 py-24 bg-bg-main">
        <div className="max-w-7xl mx-auto w-full space-y-12">
          {/* Centered: Find Your State Section */}
          <div className="max-w-4xl mx-auto">
            <Reveal className="text-center mb-16">
              <div className="flex items-center justify-center gap-2.5 mb-3">
                <div className="w-6 h-0.5 bg-brand-teal" />
                <span className="text-[11px] font-bold text-brand-teal uppercase tracking-[0.12em]">
                  State Intelligence
                </span>
                <div className="w-6 h-0.5 bg-brand-teal" />
              </div>
              <h2 className="text-[36px] md:text-[52px] font-extrabold text-navy tracking-tight leading-[1.05] mb-6">
                Find Your State.
              </h2>
              <p className="text-lg text-text-mid max-w-2xl mx-auto leading-relaxed">
                Salary data, accredited programmes, and job growth — specific to where you live.
              </p>
            </Reveal>

            <Reveal>
              <div className="bg-white border border-brand-blue/10 rounded-3xl overflow-hidden shadow-[0_10px_40px_rgba(15,45,74,0.05)] p-8">
                <style>{`
                  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                  .dropdown-item { transition: background 0.12s ease; cursor: pointer; }
                  .dropdown-item:hover { background: #f8fafc !important; }
                  .pop-card { transition: all 0.15s ease; cursor: pointer; }
                  .cta-btn { transition: background 0.2s ease !important; }
                  .cta-btn:hover { background: #1e293b !important; }
                  .clear-btn { transition: color 0.15s; }
                  .clear-btn:hover { color: #475569 !important; }
                `}</style>

                {/* Single card — fixed layout, same height always */}
                <div 
                  className="bg-white rounded-2xl border-2 transition-all overflow-visible"
                  style={{ 
                    borderColor: selectedState ? stateAccent : "#e2e8f0",
                    boxShadow: selectedState
                      ? `0 8px 32px ${stateAccent}18, 0 2px 8px rgba(0,0,0,0.05)`
                      : "0 4px 20px rgba(0,0,0,0.06)"
                  }}
                >
                  {/* ── Search bar ── always visible */}
                  <div className="p-[18px] pb-0 relative">
                    <div 
                      className={`flex items-center bg-bg-main border transition-all rounded-xl p-3 ${
                        stateFocused ? 'border-brand-teal ring-4 ring-brand-teal/10' : 'border-brand-blue/10'
                      }`}
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className="shrink-0 mr-2.5">
                        <circle cx="11" cy="11" r="7" stroke={stateFocused ? "#0d9488" : "#94a3b8"} strokeWidth="2.2" className="transition-colors" />
                        <path d="M16.5 16.5L21 21" stroke={stateFocused ? "#0d9488" : "#94a3b8"} strokeWidth="2.2" strokeLinecap="round" className="transition-colors" />
                      </svg>
                      <input
                        ref={stateInputRef}
                        value={stateQuery}
                        onChange={e => { setStateQuery(e.target.value); if (e.target.value) setSelectedState(null); }}
                        onFocus={() => setStateFocused(true)}
                        onBlur={() => setTimeout(() => setStateFocused(false), 150)}
                        placeholder="Type your state name..."
                        className="flex-1 border-none bg-transparent text-sm font-medium text-navy focus:outline-none placeholder:text-text-light"
                      />
                      {selectedState && !stateQuery && (
                        <button className="clear-btn bg-none border-none cursor-pointer text-[11px] font-semibold text-text-light px-1.5" onClick={handleStateClear}>
                          Change state
                        </button>
                      )}
                      {stateQuery && (
                        <button onClick={() => setStateQuery("")} className="bg-brand-blue/10 border-none rounded-full w-[18px] h-[18px] cursor-pointer text-[12px] flex items-center justify-center text-text-mid shrink-0">×</button>
                      )}
                    </div>

                    {/* Search dropdown */}
                    {showStateDropdown && (
                      <div className="absolute top-[calc(100%+4px)] left-[18px] right-[18px] bg-white rounded-xl border border-brand-blue/10 shadow-xl z-[100] overflow-hidden">
                        {filteredStates.slice(0, 5).map((state, i) => (
                          <div
                            key={state.abbr}
                            className="dropdown-item p-3 flex items-center justify-between border-b border-bg-main last:border-none"
                            onMouseDown={() => handleStateSelect(state)}
                          >
                            <div className="flex items-center gap-2.5">
                              <div className="w-7 h-7 rounded-md bg-brand-teal/10 flex items-center justify-center text-[9px] font-extrabold text-brand-teal">
                                {state.abbr}
                              </div>
                              <span className="text-sm font-semibold text-navy">{state.name}</span>
                            </div>
                            <div className="flex gap-3 items-center">
                              <span className="text-[13px] font-bold text-brand-teal">{state.salary}</span>
                              <span className="text-[11px] text-text-light">{state.programs} prog.</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* ── Divider ── */}
                  <div className="h-px bg-bg-main mt-[18px]" />

                  {/* ── Lower panel: fixed height, crossfade ── */}
                  <div className="relative h-[340px] overflow-hidden rounded-b-[18px]">

                    {/* BROWSE — popular state cards */}
                    <div 
                      className="absolute inset-0 transition-opacity duration-200 p-[18px]"
                      style={{ 
                        opacity: selectedState ? 0 : 1,
                        pointerEvents: selectedState ? "none" : "auto"
                      }}
                    >
                      <div className="text-[10px] font-bold text-text-light uppercase tracking-widest mb-3">
                        Most visited
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {popularStatesList.map((state, i) => {
                          const ac = STATE_ACCENTS[i];
                          return (
                            <button
                              key={state.abbr}
                              className="pop-card bg-bg-main border border-brand-blue/5 rounded-xl p-3 text-left relative overflow-hidden group hover:bg-white hover:shadow-lg hover:-translate-y-0.5"
                              onClick={() => handleStateSelect(state)}
                              style={{ 
                                borderColor: i === 0 ? ac : undefined // Just a hint
                              }}
                            >
                              <div className="absolute top-0 left-0 right-0 h-[2.5px]" style={{ background: ac }} />
                              <div className="text-[9px] font-extrabold px-1.5 py-0.5 rounded-sm mb-1.5 inline-block tracking-wider" style={{ background: `${ac}12`, color: ac }}>
                                {state.abbr}
                              </div>
                              <div className="text-[12px] font-bold text-navy mb-1.5 leading-tight">
                                {state.name}
                              </div>
                              <div className="text-[12px] font-extrabold" style={{ color: ac }}>
                                {state.salary}
                              </div>
                              <div className="text-[10px] text-brand-teal font-bold mt-0.5">
                                {state.growth}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                      <div className="text-center mt-3.5">
                        <span className="text-[12px] text-text-light">All 50 states available via search</span>
                      </div>
                    </div>

                    {/* RESULT — selected state */}
                    <div 
                      className="absolute inset-0 transition-opacity duration-200 p-[22px] pt-[18px]"
                      style={{ 
                        opacity: selectedState ? 1 : 0,
                        pointerEvents: selectedState ? "auto" : "none"
                      }}
                    >
                      {selectedState && (
                        <>
                          {/* State identity */}
                          <div className="flex items-center gap-3 mb-5">
                            <div 
                              className="w-11 h-11 rounded-xl flex items-center justify-center text-[13px] font-extrabold text-white tracking-wider shrink-0"
                              style={{ background: stateAccent }}
                            >
                              {selectedState.abbr}
                            </div>
                            <div>
                              <div className="text-[19px] font-extrabold text-navy tracking-tight">
                                {selectedState.name}
                              </div>
                              <div className="text-[11px] font-semibold mt-0.5" style={{ color: stateAccent }}>
                                PTA Career Intelligence
                              </div>
                            </div>
                          </div>

                          {/* Stats */}
                          <div className="grid grid-cols-3 gap-2.5 mb-4">
                            {[
                              ["Median Salary", selectedState.salary, stateAccent],
                              ["Programmes", selectedState.programs, "#2563eb"],
                              ["10-Yr Growth", selectedState.growth, "#22c55e"],
                            ].map(([label, value, color]) => (
                              <div key={label} className="bg-bg-main rounded-xl p-3.5 border border-brand-blue/5 text-center">
                                <div className="text-[9px] font-bold text-text-light uppercase tracking-widest mb-1.5">
                                  {label}
                                </div>
                                <div className="text-[20px] font-extrabold tracking-tight" style={{ color }}>
                                  {value}
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Page teaser */}
                          <div className="bg-bg-main rounded-lg p-2.5 mb-3.5 border border-brand-blue/5 flex gap-4.5 items-center overflow-x-auto no-scrollbar">
                            <span className="text-[10px] font-bold text-text-light uppercase tracking-widest shrink-0">
                              Page includes
                            </span>
                            {["Top cities", "School finder", "Job outlook", "Licensing"].map((item, i) => (
                              <div key={item} className="flex items-center gap-1.5">
                                <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: STATE_ACCENTS[i] }} />
                                <span className="text-[11px] text-text-mid font-medium whitespace-nowrap">{item}</span>
                              </div>
                            ))}
                          </div>

                          <button className="cta-btn w-full bg-navy text-white border-none rounded-xl p-3.5 text-sm font-bold cursor-pointer tracking-wide shadow-lg">
                            View Full {selectedState.name} PTA Report →
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
