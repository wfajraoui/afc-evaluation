import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Document } from "mongoose";
import { FighterRepository } from "@/domain/repositories/fighter.repository";
import { Fighter } from "@/domain/entities/fighter.entity";
import {
  FighterSchema,
  FighterDocument,
} from "../database/schemas/fighter.schema";

// Interface for populated reference fields
interface PopulatedReference extends Document {
  _id: any;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

@Injectable()
export class MongooseFighterRepository implements FighterRepository {
  constructor(
    @InjectModel(FighterSchema.name)
    private readonly fighterModel: Model<FighterDocument>,
  ) {}

  async findAll(): Promise<Fighter[]> {
    const fighters = await this.fighterModel
      .find()
      .populate("gradeId")
      .populate("competitorId")
      .populate("weightCategoryId")
      .exec();
    return fighters.map(this.toEntity);
  }

  async findWithPopulatedFields(): Promise<Fighter[]> {
    const fighters = await this.fighterModel
      .find()
      .populate("gradeId")
      .populate("competitorId")
      .populate("weightCategoryId")
      .exec();
    return fighters.map(this.toEntity);
  }

  async findById(id: string): Promise<Fighter | null> {
    const fighter = await this.fighterModel
      .findById(id)
      .populate("gradeId")
      .populate("competitorId")
      .populate("weightCategoryId")
      .exec();
    return fighter ? this.toEntity(fighter) : null;
  }

  async findByIdWithPopulatedFields(id: string): Promise<Fighter | null> {
    const fighter = await this.fighterModel
      .findById(id)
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
      .findById(saved._id)
      .populate("gradeId")
      .populate("competitorId")
      .populate("weightCategoryId")
      .exec();

    if (!populated) {
      throw new Error("Failed to retrieve created fighter");
    }

    return this.toEntity(populated);
  }

  async update(id: string, entity: Partial<Fighter>): Promise<Fighter | null> {
    const updated = await this.fighterModel
      .findByIdAndUpdate(id, entity, { new: true })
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

    const fighters = await this.fighterModel.aggregate([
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

    const docs = fighters.map((fighter) => new this.fighterModel(fighter));
    return docs.map(this.toEntity.bind(this));
  }

  private toEntity(doc: FighterDocument): Fighter {
    const isGradePopulated =
      doc.gradeId && typeof doc.gradeId === "object" && "name" in doc.gradeId;
    const isCompetitorPopulated =
      doc.competitorId &&
      typeof doc.competitorId === "object" &&
      "name" in doc.competitorId;
    const isWeightCategoryPopulated =
      doc.weightCategoryId &&
      typeof doc.weightCategoryId === "object" &&
      "name" in doc.weightCategoryId;

    if (
      !isGradePopulated ||
      !isCompetitorPopulated ||
      !isWeightCategoryPopulated
    ) {
      throw new Error(
        "Fighter must be populated with grade, competitor, and weightCategory data",
      );
    }

    // Type assertions for populated references (using unknown first for safety)
    const gradeRef = doc.gradeId as unknown as PopulatedReference;
    const competitorRef = doc.competitorId as unknown as PopulatedReference;
    const weightCategoryRef =
      doc.weightCategoryId as unknown as PopulatedReference;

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
        id: gradeRef._id.toString(),
        name: gradeRef.name,
        createdAt: gradeRef.createdAt,
        updatedAt: gradeRef.updatedAt,
      },
      competitor: {
        id: competitorRef._id.toString(),
        name: competitorRef.name,
        createdAt: competitorRef.createdAt,
        updatedAt: competitorRef.updatedAt,
      },
      weightCategory: {
        id: weightCategoryRef._id.toString(),
        name: weightCategoryRef.name,
        createdAt: weightCategoryRef.createdAt,
        updatedAt: weightCategoryRef.updatedAt,
      },
    };

    return new Fighter(fighterData);
  }
}
