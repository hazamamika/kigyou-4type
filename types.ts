export enum EntrepreneurType {
  A = 'A',
  B = 'B',
  C = 'C',
  D = 'D',
}

export interface Question {
  id: string;
  type: EntrepreneurType;
  text: string;
}

export interface ResultContent {
  type: EntrepreneurType;
  catchphrase: string;
  title: string;
  strength: string;
  characteristics: string;
  weakness: string;
  deathPatternTitle: string;
  deathPatternDesc: string;
  prescription: string;
  partnerType: EntrepreneurType;
}

export type DiagnosisStep = 'LANDING' | 'QUIZ' | 'LOADING' | 'RESULT';

export interface DiagnosisResult {
  primaryType: EntrepreneurType;
  secondaryType?: EntrepreneurType; // For hybrid cases
  isHybrid: boolean;
  scores: Record<EntrepreneurType, number>;
}