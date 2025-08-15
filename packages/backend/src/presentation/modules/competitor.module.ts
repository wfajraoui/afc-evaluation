import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CompetitorController } from '../controllers/competitor.controller';
import { CompetitorSchema, CompetitorSchemaFactory } from '@/infrastructure/database/schemas/competitor.schema';
import { MongooseCompetitorRepository } from '@/infrastructure/repositories/mongoose-competitor.repository';
import { CompetitorRepository, COMPETITOR_REPOSITORY } from '@/domain/repositories/competitor.repository';
import {
  CreateCompetitorUseCase,
  GetCompetitorsUseCase,
  GetCompetitorByIdUseCase,
  UpdateCompetitorUseCase,
  DeleteCompetitorUseCase,
} from '@/application/use-cases/competitor';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: CompetitorSchema.name, schema: CompetitorSchemaFactory },
    ]),
  ],
  controllers: [CompetitorController],
  providers: [
    {
      provide: COMPETITOR_REPOSITORY,
      useClass: MongooseCompetitorRepository,
    },
    CreateCompetitorUseCase,
    GetCompetitorsUseCase,
    GetCompetitorByIdUseCase,
    UpdateCompetitorUseCase,
    DeleteCompetitorUseCase,
  ],
  exports: [COMPETITOR_REPOSITORY],
})
export class CompetitorModule {}