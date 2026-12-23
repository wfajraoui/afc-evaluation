import {assertUnused} from './catalog-usage';
import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { WeightCategoryRepository } from "@/domain/repositories/weight-category.repository";
import { WeightCategory } from "@/domain/entities/weight-category.entity";
import {
  WeightCategorySchema,
  WeightCategoryDocument,
} from "@/infrastructure/database/schemas/weight-category.schema";

@Injectable()
export class MongooseWeightCategoryRepository
  implements WeightCategoryRepository
{
  constructor(
    @InjectModel(WeightCategorySchema.name)
    private readonly weightCategoryModel: Model<WeightCategoryDocument>,
  ) {}

  async findAll(): Promise<WeightCategory[]> {
    const categories = await this.weightCategoryModel.find().exec();
    return categories.map(this.toEntity);
  }

  async findById(id: string): Promise<WeightCategory | null> {
    const category = await this.weightCategoryModel.findById(id).exec();
    return category ? this.toEntity(category) : null;
  }

  async save(entity: WeightCategory): Promise<WeightCategory> {
    if (entity.id) {
      const updated = await this.weightCategoryModel
        .findByIdAndUpdate(
          entity.id,
          {
            name: entity.name,
          },
          { new: true },
        )
        .exec();

      if (!updated) {
        throw new Error(
          `Failed to update weight category with id ${entity.id}`,
        );
      }

      return this.toEntity(updated);
    } else {
      const created = new this.weightCategoryModel({
        name: entity.name,
      });
      const saved = await created.save();
      return this.toEntity(saved);
    }
  }

  async delete(id: string): Promise<boolean> {
    await assertUnused(this.weightCategoryModel.db, "weightCategoryId", id);
    const result = await this.weightCategoryModel.findByIdAndDelete(id).exec();
    return !!result;
  }

  private toEntity(doc: WeightCategoryDocument): WeightCategory {
    return new WeightCategory({
      id: doc._id.toString(),
      name: doc.name,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }
}
