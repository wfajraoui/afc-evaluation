import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { SkillStatus } from '@/domain/entities/evaluation.entity';

export type EvaluationDocument = EvaluationSchema & Document;

@Schema({ _id: false })
class SkillEvaluation {
  @Prop({ required: true, enum: SkillStatus })
  status: SkillStatus;

  @Prop({ required: false })
  improvementArea?: string;
}

const SkillEvaluationSchema = SchemaFactory.createForClass(SkillEvaluation);

@Schema({ _id: false })
class TechnicalSkills {
  @Prop({ type: SkillEvaluationSchema, required: false })
  boxing?: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: false })
  kickboxing?: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: false })
  clinch?: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: false })
  wrestling?: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: false })
  grappling?: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: false })
  jiujitsu?: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: false })
  technicalGlobal?: SkillEvaluation;
}

const TechnicalSkillsSchema = SchemaFactory.createForClass(TechnicalSkills);

@Schema({ _id: false })
class PhysicalSkills {
  @Prop({ type: SkillEvaluationSchema, required: false })
  strength?: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: false })
  endurance?: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: false })
  speedExplosiveness?: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: false })
  mobilityAgility?: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: false })
  recoveryResilience?: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: false })
  physicalGlobal?: SkillEvaluation;
}

const PhysicalSkillsSchema = SchemaFactory.createForClass(PhysicalSkills);

@Schema({ _id: false })
class MentalBehavioralSkills {
  @Prop({ type: SkillEvaluationSchema, required: false })
  stressManagement?: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: false })
  motivationDetermination?: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: false })
  concentrationFocus?: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: false })
  reactivityAdaptability?: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: false })
  attitudeRespect?: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: false })
  assiduityRegularity?: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: false })
  psychologicalGlobal?: SkillEvaluation;
}

const MentalBehavioralSkillsSchema = SchemaFactory.createForClass(MentalBehavioralSkills);

@Schema({ _id: false })
class StrategicSkills {
  @Prop({ type: SkillEvaluationSchema, required: false })
  opponentReading?: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: false })
  adaptationDuringFight?: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: false })
  distanceManagement?: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: false })
  comboChoice?: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: false })
  decisionUnderPressure?: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: false })
  strategicGlobal?: SkillEvaluation;
}

const StrategicSkillsSchema = SchemaFactory.createForClass(StrategicSkills);

@Schema({ _id: false })
class WeightRegularity {
  @Prop({ required: false })
  isRegular?: boolean;

  @Prop({ required: false })
  maxWeight?: number;
}

const WeightRegularitySchema = SchemaFactory.createForClass(WeightRegularity);

@Schema({ timestamps: true })
export class EvaluationSchema {
  @Prop({ required: true, type: Types.ObjectId, ref: 'FighterSchema' })
  fighterId: Types.ObjectId;

  @Prop({ type: TechnicalSkillsSchema, required: false })
  technicalSkills?: TechnicalSkills;

  @Prop({ type: PhysicalSkillsSchema, required: false })
  physicalSkills?: PhysicalSkills;

  @Prop({ type: MentalBehavioralSkillsSchema, required: false })
  mentalBehavioralSkills?: MentalBehavioralSkills;

  @Prop({ type: StrategicSkillsSchema, required: false })
  strategicSkills?: StrategicSkills;

  @Prop({ type: WeightRegularitySchema, required: false })
  weightRegularity?: WeightRegularity;

  @Prop({ required: false })
  fightAptitude?: boolean;

  createdAt: Date;
  updatedAt: Date;
}

export const EvaluationSchemaFactory = SchemaFactory.createForClass(EvaluationSchema);