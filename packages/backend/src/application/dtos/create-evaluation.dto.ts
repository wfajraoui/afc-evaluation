import { IsString, IsNotEmpty, IsObject, IsBoolean, ValidateNested, IsNumber } from 'class-validator';
import { Type } from 'class-transformer';
import { SkillStatus } from '@/domain/entities/evaluation.entity';

class SkillEvaluationDto {
  @IsString()
  status: SkillStatus;

  @IsString()
  improvementArea: string;
}

class TechnicalSkillsDto {
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  boxing: SkillEvaluationDto;

  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  kickboxing: SkillEvaluationDto;

  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  clinch: SkillEvaluationDto;

  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  wrestling: SkillEvaluationDto;

  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  grappling: SkillEvaluationDto;

  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  jiujitsu: SkillEvaluationDto;

  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  technicalGlobal: SkillEvaluationDto;
}

class PhysicalSkillsDto {
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  strength: SkillEvaluationDto;

  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  endurance: SkillEvaluationDto;

  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  speedExplosiveness: SkillEvaluationDto;

  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  mobilityAgility: SkillEvaluationDto;

  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  recoveryResilience: SkillEvaluationDto;

  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  physicalGlobal: SkillEvaluationDto;
}

class MentalBehavioralSkillsDto {
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  stressManagement: SkillEvaluationDto;

  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  motivationDetermination: SkillEvaluationDto;

  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  concentrationFocus: SkillEvaluationDto;

  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  reactivityAdaptability: SkillEvaluationDto;

  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  attitudeRespect: SkillEvaluationDto;

  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  assiduityRegularity: SkillEvaluationDto;

  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  psychologicalGlobal: SkillEvaluationDto;
}

class StrategicSkillsDto {
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  opponentReading: SkillEvaluationDto;

  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  adaptationDuringFight: SkillEvaluationDto;

  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  distanceManagement: SkillEvaluationDto;

  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  comboChoice: SkillEvaluationDto;

  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  decisionUnderPressure: SkillEvaluationDto;

  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  strategicGlobal: SkillEvaluationDto;
}

class WeightRegularityDto {
  @IsBoolean()
  isRegular: boolean;

  @IsNumber()
  maxWeight: number;
}

export class CreateEvaluationDto {
  @IsString()
  @IsNotEmpty()
  fighterId: string;

  @ValidateNested()
  @Type(() => TechnicalSkillsDto)
  technicalSkills: TechnicalSkillsDto;

  @ValidateNested()
  @Type(() => PhysicalSkillsDto)
  physicalSkills: PhysicalSkillsDto;

  @ValidateNested()
  @Type(() => MentalBehavioralSkillsDto)
  mentalBehavioralSkills: MentalBehavioralSkillsDto;

  @ValidateNested()
  @Type(() => StrategicSkillsDto)
  strategicSkills: StrategicSkillsDto;

  @ValidateNested()
  @Type(() => WeightRegularityDto)
  weightRegularity: WeightRegularityDto;

  @IsBoolean()
  fightAptitude: boolean;
}