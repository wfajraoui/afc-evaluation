import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { SkillStatus } from '@/domain/entities/evaluation.entity';

export type EvaluationDocument = EvaluationSchema & Document;

class SkillEvaluation {
  @Prop({ required: true, enum: SkillStatus })
  status: SkillStatus;

  @Prop({ default: '' })
  improvementArea: string;
}

const SkillEvaluationSchema = SchemaFactory.createForClass(SkillEvaluation);

class TechnicalSkills {
  @Prop({ type: SkillEvaluationSchema, required: true })
  boxing: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: true })
  kickboxing: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: true })
  clinch: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: true })
  wrestling: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: true })
  grappling: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: true })
  jiujitsu: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: true })
  technicalGlobal: SkillEvaluation;
}

const TechnicalSkillsSchema = SchemaFactory.createForClass(TechnicalSkills);

class PhysicalSkills {
  @Prop({ type: SkillEvaluationSchema, required: true })
  strength: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: true })
  endurance: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: true })
  speedExplosiveness: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: true })
  mobilityAgility: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: true })
  recoveryResilience: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: true })
  physicalGlobal: SkillEvaluation;
}

const PhysicalSkillsSchema = SchemaFactory.createForClass(PhysicalSkills);

class MentalBehavioralSkills {
  @Prop({ type: SkillEvaluationSchema, required: true })
  stressManagement: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: true })
  motivationDetermination: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: true })
  concentrationFocus: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: true })
  reactivityAdaptability: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: true })
  attitudeRespect: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: true })
  assiduityRegularity: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: true })
  psychologicalGlobal: SkillEvaluation;
}

const MentalBehavioralSkillsSchema = SchemaFactory.createForClass(MentalBehavioralSkills);

class StrategicSkills {
  @Prop({ type: SkillEvaluationSchema, required: true })
  opponentReading: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: true })
  adaptationDuringFight: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: true })
  distanceManagement: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: true })
  comboChoice: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: true })
  decisionUnderPressure: SkillEvaluation;

  @Prop({ type: SkillEvaluationSchema, required: true })
  strategicGlobal: SkillEvaluation;
}

const StrategicSkillsSchema = SchemaFactory.createForClass(StrategicSkills);

class WeightRegularity {
  @Prop({ required: true })
  isRegular: boolean;

  @Prop({ required: true })
  maxWeight: number;
}

const WeightRegularitySchema = SchemaFactory.createForClass(WeightRegularity);

@Schema({ timestamps: true })
export class EvaluationSchema {
  @Prop({ required: true, type: Types.ObjectId, ref: 'FighterSchema' })
  fighterId: Types.ObjectId;

  @Prop({ type: TechnicalSkillsSchema, required: true })
  technicalSkills: TechnicalSkills;

  @Prop({ type: PhysicalSkillsSchema, required: true })
  physicalSkills: PhysicalSkills;

  @Prop({ type: MentalBehavioralSkillsSchema, required: true })
  mentalBehavioralSkills: MentalBehavioralSkills;

  @Prop({ type: StrategicSkillsSchema, required: true })
  strategicSkills: StrategicSkills;

  @Prop({ type: WeightRegularitySchema, required: true })
  weightRegularity: WeightRegularity;

  @Prop({ required: true })
  fightAptitude: boolean;

  createdAt: Date;
  updatedAt: Date;
}

export const EvaluationSchemaFactory = SchemaFactory.createForClass(EvaluationSchema);