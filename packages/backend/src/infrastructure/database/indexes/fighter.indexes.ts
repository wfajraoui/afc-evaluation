import { Injectable, OnModuleInit } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import {
  FighterSchema,
  FighterDocument,
} from "@/infrastructure/database/schemas/fighter.schema";

@Injectable()
export class FighterIndexes implements OnModuleInit {
  constructor(
    @InjectModel(FighterSchema.name)
    private readonly fighterModel: Model<FighterDocument>,
  ) {}

  async onModuleInit() {
    await this.createIndexes();
  }

  private async createIndexes() {
    try {
      await this.fighterModel.collection.createIndex(
        {
          firstName: "text",
          lastName: "text",
          palmares: "text",
        },
        {
          name: "fighter_text_search",
        },
      );

      await this.fighterModel.collection.createIndex({ firstName: 1 });
      await this.fighterModel.collection.createIndex({ lastName: 1 });
      await this.fighterModel.collection.createIndex({ gradeId: 1 });
      await this.fighterModel.collection.createIndex({ competitorId: 1 });
      await this.fighterModel.collection.createIndex({ weightCategoryId: 1 });

      await this.fighterModel.collection.createIndex({
        firstName: 1,
        lastName: 1,
      });

      console.log("Fighter search indexes created successfully");
    } catch (error) {
      console.error("Error creating fighter indexes:", error);
    }
  }
}
