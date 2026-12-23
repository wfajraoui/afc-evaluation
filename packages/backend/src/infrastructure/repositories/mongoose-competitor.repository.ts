import {assertUnused} from './catalog-usage';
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

  async save(entity: Competitor): Promise<Competitor> {
    if (entity.id) {
      const updated = await this.competitorModel
        .findByIdAndUpdate(
          entity.id,
          {
            name: entity.name,
          },
          { new: true },
        )
        .exec();

      if (!updated) {
        throw new Error(`Failed to update competitor with id ${entity.id}`);
      }

      return this.toEntity(updated);
    } else {
      const created = new this.competitorModel({
        name: entity.name,
      });
      const saved = await created.save();
      return this.toEntity(saved);
    }
  }

  async delete(id: string): Promise<boolean> {
    await assertUnused(this.competitorModel.db, "competitorId", id);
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
