import {
  Evaluation as IEvaluation,
  SkillStatus,
  TechnicalSkills,
  PhysicalSkills,
  MentalBehavioralSkills,
  StrategicSkills,
  WeightRegularity,
} from '@afc-evaluation/shared';

export {
  SkillStatus,
  TechnicalSkills,
  PhysicalSkills,
  MentalBehavioralSkills,
  StrategicSkills,
  WeightRegularity,
};

export class Evaluation implements IEvaluation {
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