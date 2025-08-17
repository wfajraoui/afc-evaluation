import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { CompetitorRepository } from "@/domain/repositories/competitor.repository";
import { Competitor } from "@/domain/entities/competitor.entity";
import {
  CompetitorSchema,
  CompetitorDocument,
} from "@/infrastructure/database/schemas/competitor.schema";

@Injectable()
export class MongooseCompetitorRepository implements CompetitorRepository {
  constructor(
    @InjectModel(CompetitorSchema.name)
    private readonly competitorModel: Model<CompetitorDocument>,
  ) {}

  async findAll(): Promise<Competitor[]> {
    const competitors = await this.competitorModel.find().exec();
    return competitors.map(this.toEntity);
  }

  async findById(id: string): Promise<Competitor | null> {
    const competitor = await this.competitorModel.findById(id).exec();
    return competitor ? this.toEntity(competitor) : null;
  }

  async create(entity: Partial<Competitor>): Promise<Competitor> {
    const created = new this.competitorModel(entity);
    const saved = await created.save();
    return this.toEntity(saved);
  }

  async update(
    id: string,
    entity: Partial<Competitor>,
  ): Promise<Competitor | null> {
    const updated = await this.competitorModel
      .findByIdAndUpdate(id, entity, { new: true })
      .exec();
    return updated ? this.toEntity(updated) : null;
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.competitorModel.findByIdAndDelete(id).exec();
    return !!result;
  }

  private toEntity(doc: CompetitorDocument): Competitor {
    return new Competitor({
      id: doc._id.toString(),
      name: doc.name,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }
}
