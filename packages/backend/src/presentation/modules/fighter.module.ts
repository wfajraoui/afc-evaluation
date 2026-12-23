import {PortraitController} from "@/presentation/controllers/portrait.controller";
import { FIGHTER_REPOSITORY } from "@/domain/repositories/fighter.repository";
import { MongooseFighterRepository } from "@/infrastructure/repositories/mongoose-fighter.repository";
import { FighterController } from "@/presentation/controllers/fighter.controller";
import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import {
  FighterSchema,
  FighterSchemaFactory,
} from "@/infrastructure/database/schemas/fighter.schema";
import { GradeModule } from "./grade.module";
import { CompetitorModule } from "./competitor.module";
import { WeightCategoryModule } from "./weight-category.module";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: FighterSchema.name, schema: FighterSchemaFactory },
    ]),
    GradeModule,
    CompetitorModule,
    WeightCategoryModule,
  ],
  controllers: [FighterController,PortraitController],
  providers: [
    {
      provide: FIGHTER_REPOSITORY,
      useClass: MongooseFighterRepository,
    },
  ],
  exports: [FIGHTER_REPOSITORY],
})
export class FighterModule {}
