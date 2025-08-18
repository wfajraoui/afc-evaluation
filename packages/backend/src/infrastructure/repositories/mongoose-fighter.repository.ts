import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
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
import { PaginationOptions, PaginatedResult } from "@afc-evaluation/shared";
import { CreateFighterDto } from "@/application/dtos/create-fighter.dto";
import { UpdateFighterDto } from "@/application/dtos/update-fighter.dto";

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

  async create(entity: CreateFighterDto): Promise<Fighter> {
    const entityWithObjectIds: Omit<FighterSchema, "createdAt" | "updatedAt"> =
      {
        ...entity,
        birthDate: new Date(entity.birthDate),
        documentsUpToDate: entity.documentsUpToDate ?? false,
        gradeId: new Types.ObjectId(entity.gradeId),
        competitorId: new Types.ObjectId(entity.competitorId),
        weightCategoryId: new Types.ObjectId(entity.weightCategoryId),
      };

    const created = new this.fighterModel(entityWithObjectIds);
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

  async update(id: string, entity: UpdateFighterDto): Promise<Fighter | null> {
    const entityWithObjectIds: Partial<
      Omit<FighterSchema, "createdAt" | "updatedAt">
    > = {
      ...entity,
      birthDate: entity.birthDate ? new Date(entity.birthDate) : undefined,
      gradeId: new Types.ObjectId(entity.gradeId),
      competitorId: new Types.ObjectId(entity.competitorId),
      weightCategoryId: new Types.ObjectId(entity.weightCategoryId),
    };

    const updated = await this.fighterModel
      .findByIdAndUpdate<PopulatedFighterDocument>(id, entityWithObjectIds, {
        new: true,
      })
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
        id: doc.gradeId?._id?.toString(),
        name: doc.gradeId.name,
        createdAt: doc.gradeId.createdAt,
        updatedAt: doc.gradeId.updatedAt,
      },
      competitor: {
        id: doc.competitorId?._id?.toString(),
        name: doc.competitorId.name,
        createdAt: doc.competitorId.createdAt,
        updatedAt: doc.competitorId.updatedAt,
      },
      weightCategory: {
        id: doc.weightCategoryId?._id?.toString(),
        name: doc.weightCategoryId.name,
        createdAt: doc.weightCategoryId.createdAt,
        updatedAt: doc.weightCategoryId.updatedAt,
      },
    };

    return new Fighter(fighterData);
  }

  async searchPaginated(
    options: PaginationOptions,
    keyword?: string,
  ): Promise<PaginatedResult<Fighter>> {
    // Default pagination options
    const { page = 1, limit = 10 } = options || {};
    const skip = (page - 1) * limit;

    let matchStages = [];

    if (keyword && keyword.trim()) {
      const searchRegex = new RegExp(keyword.trim(), "i");

      matchStages = [
        {
          $match: {
            $or: [
              { firstName: searchRegex },
              { lastName: searchRegex },
              { palmares: searchRegex },
              { "gradeId.name": searchRegex },
              { "competitorId.name": searchRegex },
              { "weightCategoryId.name": searchRegex },
            ],
          },
        },
      ];
    }

    const aggregationPipeline = [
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
        $addFields: {
          gradeId: { $arrayElemAt: ["$grade", 0] },
          competitorId: { $arrayElemAt: ["$competitor", 0] },
          weightCategoryId: { $arrayElemAt: ["$weightCategory", 0] },
        },
      },
      ...matchStages,
      {
        $project: {
          grade: 0,
          competitor: 0,
          weightCategory: 0,
        },
      },
    ];

    const [fighters, totalCount] = await Promise.all([
      this.fighterModel.aggregate<PopulatedFighterDocument>([
        ...aggregationPipeline,
        { $skip: skip },
        { $limit: limit },
      ]),
      this.fighterModel
        .aggregate([...aggregationPipeline, { $count: "total" }])
        .then((result) => result[0]?.total || 0),
    ]);

    const data = fighters.map((fighter) =>
      this.toEntity(fighter as unknown as PopulatedFighterDocument),
    );

    const totalPages = Math.ceil(totalCount / limit);

    return {
      data,
      total: totalCount,
      page,
      limit,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1,
    };
  }
}
