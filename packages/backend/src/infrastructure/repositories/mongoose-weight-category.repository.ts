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

  async create(entity: Partial<WeightCategory>): Promise<WeightCategory> {
    const created = new this.weightCategoryModel(entity);
    const saved = await created.save();
    return this.toEntity(saved);
  }

  async update(
    id: string,
    entity: Partial<WeightCategory>,
  ): Promise<WeightCategory | null> {
    const updated = await this.weightCategoryModel
      .findByIdAndUpdate(id, entity, { new: true })
      .exec();
    return updated ? this.toEntity(updated) : null;
  }

  async delete(id: string): Promise<boolean> {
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
