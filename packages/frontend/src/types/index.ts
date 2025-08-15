export enum Gender {
  MALE = 'masculin',
  FEMALE = 'féminin',
}

export enum SkillStatus {
  ACQUIRED = 'acquis',
  NOT_ACQUIRED = 'non acquis',
  IN_PROGRESS = 'en cours',
}

export interface Grade {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Competitor {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface WeightCategory {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Fighter {
  id: string;
  firstName: string;
  lastName: string;
  birthDate: Date;
  photoUrl?: string;
  gender: Gender;
  palmares?: string;
  documentsUpToDate: boolean;
  createdAt: Date;
  updatedAt: Date;
  grade: Grade;
  competitor: Competitor;
  weightCategory: WeightCategory;
}

export interface SkillEvaluation {
  status: SkillStatus;
  improvementArea: string;
}

export interface TechnicalSkills {
  boxing: SkillEvaluation;
  kickboxing: SkillEvaluation;
  clinch: SkillEvaluation;
  wrestling: SkillEvaluation;
  grappling: SkillEvaluation;
  jiujitsu: SkillEvaluation;
  technicalGlobal: SkillEvaluation;
}

export interface PhysicalSkills {
  strength: SkillEvaluation;
  endurance: SkillEvaluation;
  speedExplosiveness: SkillEvaluation;
  mobilityAgility: SkillEvaluation;
  recoveryResilience: SkillEvaluation;
  physicalGlobal: SkillEvaluation;
}

export interface MentalBehavioralSkills {
  stressManagement: SkillEvaluation;
  motivationDetermination: SkillEvaluation;
  concentrationFocus: SkillEvaluation;
  reactivityAdaptability: SkillEvaluation;
  attitudeRespect: SkillEvaluation;
  assiduityRegularity: SkillEvaluation;
  psychologicalGlobal: SkillEvaluation;
}

export interface StrategicSkills {
  opponentReading: SkillEvaluation;
  adaptationDuringFight: SkillEvaluation;
  distanceManagement: SkillEvaluation;
  comboChoice: SkillEvaluation;
  decisionUnderPressure: SkillEvaluation;
  strategicGlobal: SkillEvaluation;
}

export interface WeightRegularity {
  isRegular: boolean;
  maxWeight: number;
}

export interface Evaluation {
  id: string;
  fighterId: string;
  technicalSkills: TechnicalSkills;
  physicalSkills: PhysicalSkills;
  mentalBehavioralSkills: MentalBehavioralSkills;
  strategicSkills: StrategicSkills;
  weightRegularity: WeightRegularity;
  fightAptitude: boolean;
  createdAt: Date;
  updatedAt: Date;
}
