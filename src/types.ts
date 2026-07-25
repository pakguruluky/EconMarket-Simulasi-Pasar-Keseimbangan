export interface ProductPreset {
  id: string;
  name: string;
  category: string;
  unit: string;
  baseDemand: { a: number; b: number }; // Qd = a - bP
  baseSupply: { c: number; d: number };  // Qs = -c + dP
  defaultPrice: number;
  minPrice: number;
  maxPrice: number;
  priceStep: number;
  description: string;
}

export interface SimulationParams {
  productId: string;
  customA: number;
  customB: number;
  customC: number;
  customD: number;
  currentPrice: number;
  incomeFactor: number; // -50 to +50 percent
  tasteFactor: number;  // -50 to +50 percent
  costFactor: number;   // -50 to +50 percent (increases cost -> reduces supply)
  techFactor: number;   // 0 to +50 percent (increases tech -> increases supply)
}

export interface MarketCalculation {
  Pe: number; // Equilibrium Price
  Qe: number; // Equilibrium Quantity
  effectiveA: number;
  effectiveB: number;
  effectiveC: number;
  effectiveD: number;
  currentP: number;
  currentQd: number;
  currentQs: number;
  difference: number; // |Qd - Qs|
  state: 'EQUILIBRIUM' | 'SURPLUS' | 'SHORTAGE';
  stateLabel: string;
  summaryFeedback: string;
  detailedAnalysis: string;
  economicAdvice: string;
}

export interface ChartDataPoint {
  price: number;
  Qd: number;
  Qs: number;
  isEquilibrium?: boolean;
}

export interface StudentIdentity {
  nama: string;
  kelas: string;
  noAbsen: string;
  sekolah: string;
  kelompok: string;
  tanggal: string;
}

export interface LkpdAnswers {
  // Practice Problem 1
  q1_Pe: string;
  q1_Qe: string;
  q1_explanation: string;
  
  // Practice Problem 2
  q2_condition: string; // 'surplus' | 'shortage' | 'equilibrium'
  q2_amount: string;
  q2_action: string;
  
  // Practice Problem 3 (Shift case)
  q3_demandShiftEffect: string;
  q3_supplyShiftEffect: string;
  
  // Simulation Data Recording
  simP: string;
  simQd: string;
  simQs: string;
  simState: string;
  
  // Reflection & Conclusion
  reflection1: string;
  reflection2: string;
  conclusion: string;
}

export interface LkpdGrade {
  totalScore: number;
  maxScore: number;
  feedback: string[];
  isSubmitted: boolean;
}

export interface GlossaryItem {
  term: string;
  category: 'Demand' | 'Supply' | 'Equilibrium' | 'Market Policy';
  definition: string;
  example: string;
}

export interface LearningObjective {
  id: string;
  code: string;
  title: string;
  description: string;
  iconName: string;
}
