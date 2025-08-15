export enum SkillStatus {
  ACQUIRED = 'acquis',
  NOT_ACQUIRED = 'non acquis',
  IN_PROGRESS = 'en cours',
}

export interface TechnicalSkills {
  boxing: {
    status: SkillStatus;
    improvementArea: string;
  };
  kickboxing: {
    status: SkillStatus;
    improvementArea: string;
  };
  clinch: {
    status: SkillStatus;
    improvementArea: string;
  };
  wrestling: {
    status: SkillStatus;
    improvementArea: string;
  };
  grappling: {
    status: SkillStatus;
    improvementArea: string;
  };
  jiujitsu: {
    status: SkillStatus;
    improvementArea: string;
  };
  technicalGlobal: {
    status: SkillStatus;
    improvementArea: string;
  };
}

export interface PhysicalSkills {
  strength: {
    status: SkillStatus;
    improvementArea: string;
  };
  endurance: {
    status: SkillStatus;
    improvementArea: string;
  };
  speedExplosiveness: {
    status: SkillStatus;
    improvementArea: string;
  };
  mobilityAgility: {
    status: SkillStatus;
    improvementArea: string;
  };
  recoveryResilience: {
    status: SkillStatus;
    improvementArea: string;
  };
  physicalGlobal: {
    status: SkillStatus;
    improvementArea: string;
  };
}

export interface MentalBehavioralSkills {
  stressManagement: {
    status: SkillStatus;
    improvementArea: string;
  };
  motivationDetermination: {
    status: SkillStatus;
    improvementArea: string;
  };
  concentrationFocus: {
    status: SkillStatus;
    improvementArea: string;
  };
  reactivityAdaptability: {
    status: SkillStatus;
    improvementArea: string;
  };
  attitudeRespect: {
    status: SkillStatus;
    improvementArea: string;
  };
  assiduityRegularity: {
    status: SkillStatus;
    improvementArea: string;
  };
  psychologicalGlobal: {
    status: SkillStatus;
    improvementArea: string;
  };
}

export interface StrategicSkills {
  opponentReading: {
    status: SkillStatus;
    improvementArea: string;
  };
  adaptationDuringFight: {
    status: SkillStatus;
    improvementArea: string;
  };
  distanceManagement: {
    status: SkillStatus;
    improvementArea: string;
  };
  comboChoice: {
    status: SkillStatus;
    improvementArea: string;
  };
  decisionUnderPressure: {
    status: SkillStatus;
    improvementArea: string;
  };
  strategicGlobal: {
    status: SkillStatus;
    improvementArea: string;
  };
}

export interface WeightRegularity {
  isRegular: boolean;
  maxWeight: number;
}

export class Evaluation {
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

  constructor(partial: Partial<Evaluation>) {
    Object.assign(this, partial);
  }
}