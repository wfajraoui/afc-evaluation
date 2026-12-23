import { IsString, IsNotEmpty, IsEnum, Min, Max, IsMongoId, IsBoolean, ValidateNested, IsNumber, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
import { SkillStatus } from '@/domain/entities/evaluation.entity';

class SkillEvaluationDto {
  @IsEnum(SkillStatus)
  status: SkillStatus;

  @IsOptional()
  @IsString()
  improvementArea?: string;
}

class TechnicalSkillsDto {
  @IsOptional()
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  boxing?: SkillEvaluationDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  kickboxing?: SkillEvaluationDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  clinch?: SkillEvaluationDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  wrestling?: SkillEvaluationDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  grappling?: SkillEvaluationDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  jiujitsu?: SkillEvaluationDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  technicalGlobal?: SkillEvaluationDto;
}

class PhysicalSkillsDto {
  @IsOptional()
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  strength?: SkillEvaluationDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  endurance?: SkillEvaluationDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  speedExplosiveness?: SkillEvaluationDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  mobilityAgility?: SkillEvaluationDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  recoveryResilience?: SkillEvaluationDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  physicalGlobal?: SkillEvaluationDto;
}

class MentalBehavioralSkillsDto {
  @IsOptional()
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  stressManagement?: SkillEvaluationDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  motivationDetermination?: SkillEvaluationDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  concentrationFocus?: SkillEvaluationDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  reactivityAdaptability?: SkillEvaluationDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  attitudeRespect?: SkillEvaluationDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  assiduityRegularity?: SkillEvaluationDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  psychologicalGlobal?: SkillEvaluationDto;
}

class StrategicSkillsDto {
  @IsOptional()
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  opponentReading?: SkillEvaluationDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  adaptationDuringFight?: SkillEvaluationDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  distanceManagement?: SkillEvaluationDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  comboChoice?: SkillEvaluationDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  decisionUnderPressure?: SkillEvaluationDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => SkillEvaluationDto)
  strategicGlobal?: SkillEvaluationDto;
}

class WeightRegularityDto {
  @IsOptional()
  @IsBoolean()
  isRegular?: boolean;

  @IsOptional()
  @Min(0)
  @Max(200)
  @IsNumber()
  maxWeight?: number;
}

export class CreateEvaluationDto {
  @IsString()
  @IsMongoId()
  fighterId: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => TechnicalSkillsDto)
  technicalSkills?: TechnicalSkillsDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => PhysicalSkillsDto)
  physicalSkills?: PhysicalSkillsDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => MentalBehavioralSkillsDto)
  mentalBehavioralSkills?: MentalBehavioralSkillsDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => StrategicSkillsDto)
  strategicSkills?: StrategicSkillsDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => WeightRegularityDto)
  weightRegularity?: WeightRegularityDto;

  @IsOptional()
  @IsBoolean()
  fightAptitude?: boolean;
}