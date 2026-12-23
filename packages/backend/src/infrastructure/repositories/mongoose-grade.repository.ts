import {assertUnused} from './catalog-usage';
import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { GradeRepository } from "@/domain/repositories/grade.repository";
import { Grade } from "@/domain/entities/grade.entity";
import {
  GradeSchema,
  GradeDocument,
} from "@/infrastructure/database/schemas/grade.schema";

@Injectable()
export class MongooseGradeRepository implements GradeRepository {
  constructor(
    @InjectModel(GradeSchema.name)
    private readonly gradeModel: Model<GradeDocument>,
  ) {}

  async findAll(): Promise<Grade[]> {
    const grades = await this.gradeModel.find().exec();
    return grades.map(this.toEntity);
  }

  async findById(id: string): Promise<Grade | null> {
    const grade = await this.gradeModel.findById(id).exec();
    return grade ? this.toEntity(grade) : null;
  }

  async save(entity: Grade): Promise<Grade> {
    if (entity.id) {
      const updated = await this.gradeModel
        .findByIdAndUpdate(
          entity.id,
          {
            name: entity.name,
          },
          { new: true },
        )
        .exec();

      if (!updated) {
        throw new Error(`Failed to update grade with id ${entity.id}`);
      }

      return this.toEntity(updated);
    } else {
      const created = new this.gradeModel({
        name: entity.name,
      });
      const saved = await created.save();
      return this.toEntity(saved);
    }
  }

  async delete(id: string): Promise<boolean> {
    await assertUnused(this.gradeModel.db, "gradeId", id);
    const result = await this.gradeModel.findByIdAndDelete(id).exec();
    return !!result;
  }

  private toEntity(doc: GradeDocument): Grade {
    return new Grade({
      id: doc._id.toString(),
      name: doc.name,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }
}
