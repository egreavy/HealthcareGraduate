export interface Career {
  id: string;
  name: string;
  medianSalary: number;
  programLength: string;
  demandIndicator: 'High' | 'Moderate' | 'Stable';
  growth: number;
  accreditedPrograms: number;
  licensingRequired: boolean;
  competitivenessTier: 'High' | 'Moderate' | 'Stable';
  roiPayback: number;
  // Alignment Metadata
  metadata: {
    physicalDemand: number; // 1-5
    patientInteraction: number; // 1-5
    detailOrientation: number; // 1-5
    teamEnvironment: number; // 1-5
    earningCeiling: number; // 1-5
    geoFlexibility: number; // 1-5
    studyDurationMonths: number;
    tuitionMedian: number;
    licensingDifficulty: number; // 1-5
    jobSecurity: number; // 1-5
    growthRate: number; // %
  };
  accreditationBody?: string;
  tagline?: string;
}

export interface StateData {
  state: string;
  medianSalary: number;
  jobGrowth: number;
  accreditedPrograms: number;
  medianTuition: number;
  competitiveness: 'High' | 'Medium' | 'Low';
}

export interface Program {
  id: string;
  name: string;
  city: string;
  tuition: number;
  length: string;
  passRate: number;
  accreditation: string;
  nextStart: string;
  distance?: number;
  paybackMonths?: number;
}
