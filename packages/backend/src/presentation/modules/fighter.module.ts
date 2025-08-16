import { FIGHTER_REPOSITORY } from "@/domain/repositories/fighter.repository";
import { MongooseFighterRepository } from "@/infrastructure/repositories/mongoose-fighter.repository";
import { FighterController } from "@/presentation/controllers/fighter.controller";
import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import {
  FighterSchema,
  FighterSchemaFactory,
} from "@/infrastructure/database/schemas/fighter.schema";
import {
  CreateFighterUseCase,
  GetFightersUseCase,
  GetFighterByIdUseCase,
  UpdateFighterUseCase,
  DeleteFighterUseCase,
} from "@/application/use-cases/fighter";
import { FighterIndexes } from "@/infrastructure/database/indexes/fighter.indexes";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: FighterSchema.name, schema: FighterSchemaFactory },
    ]),
  ],
  controllers: [FighterController],
  providers: [
    {
      provide: FIGHTER_REPOSITORY,
      useClass: MongooseFighterRepository,
    },
    CreateFighterUseCase,
    GetFightersUseCase,
    GetFighterByIdUseCase,
    UpdateFighterUseCase,
    DeleteFighterUseCase,
    FighterIndexes,
  ],
  exports: [FIGHTER_REPOSITORY],
})
export class FighterModule {}
