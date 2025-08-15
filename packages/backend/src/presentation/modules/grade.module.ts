import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { GradeController } from '../controllers/grade.controller';
import { GradeSchema, GradeSchemaFactory } from '@/infrastructure/database/schemas/grade.schema';
import { MongooseGradeRepository } from '@/infrastructure/repositories/mongoose-grade.repository';
import { GradeRepository, GRADE_REPOSITORY } from '@/domain/repositories/grade.repository';
import {
  CreateGradeUseCase,
  GetGradesUseCase,
  GetGradeByIdUseCase,
  UpdateGradeUseCase,
  DeleteGradeUseCase,
} from '@/application/use-cases/grade';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: GradeSchema.name, schema: GradeSchemaFactory },
    ]),
  ],
  controllers: [GradeController],
  providers: [
    {
      provide: GRADE_REPOSITORY,
      useClass: MongooseGradeRepository,
    },
    CreateGradeUseCase,
    GetGradesUseCase,
    GetGradeByIdUseCase,
    UpdateGradeUseCase,
    DeleteGradeUseCase,
  ],
  exports: [GRADE_REPOSITORY],
})
export class GradeModule {}