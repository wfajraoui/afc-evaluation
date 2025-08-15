import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { EvaluationRepository } from '@/domain/repositories/evaluation.repository';
import { Evaluation } from '@/domain/entities/evaluation.entity';
import { EvaluationSchema, EvaluationDocument } from '../database/schemas/evaluation.schema';

@Injectable()
export class MongooseEvaluationRepository implements EvaluationRepository {
  constructor(
    @InjectModel(EvaluationSchema.name)
    private readonly evaluationModel: Model<EvaluationDocument>,
  ) {}

  async findAll(): Promise<Evaluation[]> {
    const evaluations = await this.evaluationModel.find().exec();
    return evaluations.map(this.toEntity);
  }

  async findById(id: string): Promise<Evaluation | null> {
    const evaluation = await this.evaluationModel.findById(id).exec();
    return evaluation ? this.toEntity(evaluation) : null;
  }

  async findByFighterId(fighterId: string): Promise<Evaluation | null> {
    const evaluation = await this.evaluationModel.findOne({ fighterId }).exec();
    return evaluation ? this.toEntity(evaluation) : null;
  }

  async create(entity: Partial<Evaluation>): Promise<Evaluation> {
    const created = new this.evaluationModel(entity);
    const saved = await created.save();
    return this.toEntity(saved);
  }

  async update(id: string, entity: Partial<Evaluation>): Promise<Evaluation | null> {
    const updated = await this.evaluationModel
      .findByIdAndUpdate(id, entity, { new: true })
      .exec();
    return updated ? this.toEntity(updated) : null;
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.evaluationModel.findByIdAndDelete(id).exec();
    return !!result;
  }

  private toEntity(doc: EvaluationDocument): Evaluation {
    return new Evaluation({
      id: doc._id.toString(),
      fighterId: doc.fighterId.toString(),
      technicalSkills: doc.technicalSkills,
      physicalSkills: doc.physicalSkills,
      mentalBehavioralSkills: doc.mentalBehavioralSkills,
      strategicSkills: doc.strategicSkills,
      weightRegularity: doc.weightRegularity,
      fightAptitude: doc.fightAptitude,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }
}