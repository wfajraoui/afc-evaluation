import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { GradeController } from '../controllers/grade.controller';
import { GradeSchema, GradeSchemaFactory } from '@/infrastructure/database/schemas/grade.schema';
import { MongooseGradeRepository } from '@/infrastructure/repositories/mongoose-grade.repository';
import { GradeRepository, GRADE_REPOSITORY } from '@/domain/repositories/grade.repository';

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
  ],
  exports: [GRADE_REPOSITORY],
})
export class GradeModule {}