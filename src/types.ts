export type ComponentType = 
  | 'resistor' 
  | 'capacitor' 
  | 'inductor' 
  | 'diode' 
  | 'led' 
  | 'transistor' 
  | 'switch' 
  | 'battery' 
  | 'logic_and' 
  | 'logic_or' 
  | 'logic_not' 
  | 'voltmeter' 
  | 'ammeter';

export interface CircuitElement {
  id: string;
  type: ComponentType;
  name: string;
  value: number; // Resistance (Ohm), Capacitance (uF), Voltage (V), etc.
  unit: string;
  x: number;
  y: number;
  rotation: number;
  isOpen?: boolean; // For switch
  isBlown?: boolean; // If overload
  state?: any;
}

export interface QuizQuestion {
  id: string;
  grade: number; // 8, 9, 10, 12
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  imageHint?: string;
  codeColor?: string[]; // for resistor color code questions
}

export interface LeaderboardItem {
  id: string;
  studentName: string;
  studentClass: string;
  score: number;
  totalQuestions: number;
  topic: string;
  timeSpentSec: number;
  date: string;
  badges: string[];
}

export interface ElectronicComponentInfo {
  id: ComponentType;
  nameVi: string;
  symbol: string;
  unit: string;
  description: string;
  functionality: string;
  realWorldApp: string;
  colorCodeSupport?: boolean;
  schematicSvg: string;
  formula?: string;
}

export interface ResistorColorBand {
  color: string;
  hex: string;
  value: number;
  multiplier: number;
  tolerance?: string;
  textWhite?: boolean;
}
