import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { FighterRepository } from "@/domain/repositories/fighter.repository";
import { Fighter } from "@/domain/entities/fighter.entity";
import {
  FighterSchema,
  FighterDocument,
} from "@/infrastructure/database/schemas/fighter.schema";
import { GradeDocument } from "@/infrastructure/database/schemas/grade.schema";
import { CompetitorDocument } from "@/infrastructure/database/schemas/competitor.schema";
import { WeightCategoryDocument } from "@/infrastructure/database/schemas/weight-category.schema";
import { FighterCreationFailedError } from "@/domain/exceptions/fighter.exceptions";

interface PopulatedFighterDocument
  extends Omit<
    FighterDocument,
    "gradeId" | "competitorId" | "weightCategoryId"
  > {
  gradeId: GradeDocument;
  competitorId: CompetitorDocument;
  weightCategoryId: WeightCategoryDocument;
}

@Injectable()
export class MongooseFighterRepository implements FighterRepository {
  constructor(
    @InjectModel(FighterSchema.name)
    private readonly fighterModel: Model<FighterDocument>,
  ) {}

  async findAll(): Promise<Fighter[]> {
    const fighters = await this.fighterModel
      .find<PopulatedFighterDocument>()
      .populate("gradeId")
      .populate("competitorId")
      .populate("weightCategoryId")
      .exec();
    return fighters.map((fighter) => this.toEntity(fighter));
  }

  async findWithPopulatedFields(): Promise<Fighter[]> {
    const fighters = await this.fighterModel
      .find<PopulatedFighterDocument>()
      .populate("gradeId")
      .populate("competitorId")
      .populate("weightCategoryId")
      .exec();
    return fighters.map((fighter) => this.toEntity(fighter));
  }

  async findById(id: string): Promise<Fighter | null> {
    const fighter = await this.fighterModel
      .findById<PopulatedFighterDocument>(id)
      .populate("gradeId")
      .populate("competitorId")
      .populate("weightCategoryId")
      .exec();
    return fighter
      ? this.toEntity(fighter as unknown as PopulatedFighterDocument)
      : null;
  }

  async findByIdWithPopulatedFields(id: string): Promise<Fighter | null> {
    const fighter = await this.fighterModel
      .findById<PopulatedFighterDocument>(id)
      .populate("gradeId")
      .populate("competitorId")
      .populate("weightCategoryId")
      .exec();
    return fighter ? this.toEntity(fighter) : null;
  }

  async create(entity: Partial<Fighter>): Promise<Fighter> {
    const created = new this.fighterModel(entity);
    const saved = await created.save();
    const populated = await this.fighterModel
      .findById<PopulatedFighterDocument>(saved._id)
      .populate("gradeId")
      .populate("competitorId")
      .populate("weightCategoryId")
      .exec();

    if (!populated) {
      throw new FighterCreationFailedError(
        "Failed to retrieve created fighter after save",
      );
    }

    return this.toEntity(populated);
  }

  async update(id: string, entity: Partial<Fighter>): Promise<Fighter | null> {
    const updated = await this.fighterModel
      .findByIdAndUpdate<PopulatedFighterDocument>(id, entity, { new: true })
      .populate("gradeId")
      .populate("competitorId")
      .populate("weightCategoryId")
      .exec();
    return updated ? this.toEntity(updated) : null;
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.fighterModel.findByIdAndDelete(id).exec();
    return !!result;
  }

  async search(keyword: string): Promise<Fighter[]> {
    const searchRegex = new RegExp(keyword, "i"); // Case-insensitive search

    const fighters =
      await this.fighterModel.aggregate<PopulatedFighterDocument>([
        {
          $lookup: {
            from: "gradeschemas",
            localField: "gradeId",
            foreignField: "_id",
            as: "grade",
          },
        },
        {
          $lookup: {
            from: "competitorschemas",
            localField: "competitorId",
            foreignField: "_id",
            as: "competitor",
          },
        },
        {
          $lookup: {
            from: "weightcategoryschemas",
            localField: "weightCategoryId",
            foreignField: "_id",
            as: "weightCategory",
          },
        },
        {
          $match: {
            $or: [
              { firstName: searchRegex },
              { lastName: searchRegex },
              { palmares: searchRegex },
              { "grade.name": searchRegex },
              { "competitor.name": searchRegex },
              { "weightCategory.name": searchRegex },
            ],
          },
        },
        {
          $addFields: {
            gradeId: { $arrayElemAt: ["$grade", 0] },
            competitorId: { $arrayElemAt: ["$competitor", 0] },
            weightCategoryId: { $arrayElemAt: ["$weightCategory", 0] },
          },
        },
        {
          $project: {
            grade: 0,
            competitor: 0,
            weightCategory: 0,
          },
        },
      ]);

    // Convert aggregation results to entities directly
    return fighters.map((fighter) =>
      this.toEntity(fighter as unknown as PopulatedFighterDocument),
    );
  }

  private toEntity(doc: PopulatedFighterDocument): Fighter {
    const fighterData: Fighter = {
      id: doc._id.toString(),
      firstName: doc.firstName,
      lastName: doc.lastName,
      birthDate: doc.birthDate,
      photoUrl: doc.photoUrl,
      gender: doc.gender,
      palmares: doc.palmares,
      documentsUpToDate: doc.documentsUpToDate,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
      grade: {
        id: doc.gradeId._id.toString(),
        name: doc.gradeId.name,
        createdAt: doc.gradeId.createdAt,
        updatedAt: doc.gradeId.updatedAt,
      },
      competitor: {
        id: doc.competitorId._id.toString(),
        name: doc.competitorId.name,
        createdAt: doc.competitorId.createdAt,
        updatedAt: doc.competitorId.updatedAt,
      },
      weightCategory: {
        id: doc.weightCategoryId._id.toString(),
        name: doc.weightCategoryId.name,
        createdAt: doc.weightCategoryId.createdAt,
        updatedAt: doc.weightCategoryId.updatedAt,
      },
    };

    return new Fighter(fighterData);
  }
}
