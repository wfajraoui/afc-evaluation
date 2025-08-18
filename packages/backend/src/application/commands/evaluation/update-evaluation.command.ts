import { 
  TechnicalSkills, 
  PhysicalSkills, 
  MentalBehavioralSkills, 
  StrategicSkills, 
  WeightRegularity 
} from "@/domain/entities/evaluation.entity";

export interface UpdateEvaluationCommand {
  fighterId?: string;
  technicalSkills?: TechnicalSkills;
  physicalSkills?: PhysicalSkills;
  mentalBehavioralSkills?: MentalBehavioralSkills;
  strategicSkills?: StrategicSkills;
  weightRegularity?: WeightRegularity;
  fightAptitude?: boolean;
}