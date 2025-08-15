import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { EvaluationController } from '../controllers/evaluation.controller';
import { EvaluationSchema, EvaluationSchemaFactory } from '@/infrastructure/database/schemas/evaluation.schema';
import { MongooseEvaluationRepository } from '@/infrastructure/repositories/mongoose-evaluation.repository';
import { EvaluationRepository, EVALUATION_REPOSITORY } from '@/domain/repositories/evaluation.repository';
import {
  CreateEvaluationUseCase,
  GetEvaluationsUseCase,
  GetEvaluationByIdUseCase,
  GetEvaluationsByFighterUseCase,
  UpdateEvaluationUseCase,
  DeleteEvaluationUseCase,
} from '@/application/use-cases/evaluation';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: EvaluationSchema.name, schema: EvaluationSchemaFactory },
    ]),
  ],
  controllers: [EvaluationController],
  providers: [
    {
      provide: EVALUATION_REPOSITORY,
      useClass: MongooseEvaluationRepository,
    },
    CreateEvaluationUseCase,
    GetEvaluationsUseCase,
    GetEvaluationByIdUseCase,
    GetEvaluationsByFighterUseCase,
    UpdateEvaluationUseCase,
    DeleteEvaluationUseCase,
  ],
  exports: [EVALUATION_REPOSITORY],
})
export class EvaluationModule {}