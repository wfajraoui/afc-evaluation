import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { WeightCategoryController } from '../controllers/weight-category.controller';
import { WeightCategorySchema, WeightCategorySchemaFactory } from '@/infrastructure/database/schemas/weight-category.schema';
import { MongooseWeightCategoryRepository } from '@/infrastructure/repositories/mongoose-weight-category.repository';
import { WeightCategoryRepository, WEIGHT_CATEGORY_REPOSITORY } from '@/domain/repositories/weight-category.repository';
import {
  CreateWeightCategoryUseCase,
  GetWeightCategoriesUseCase,
  GetWeightCategoryByIdUseCase,
  UpdateWeightCategoryUseCase,
  DeleteWeightCategoryUseCase,
} from '@/application/use-cases/weight-category';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: WeightCategorySchema.name, schema: WeightCategorySchemaFactory },
    ]),
  ],
  controllers: [WeightCategoryController],
  providers: [
    {
      provide: WEIGHT_CATEGORY_REPOSITORY,
      useClass: MongooseWeightCategoryRepository,
    },
    CreateWeightCategoryUseCase,
    GetWeightCategoriesUseCase,
    GetWeightCategoryByIdUseCase,
    UpdateWeightCategoryUseCase,
    DeleteWeightCategoryUseCase,
  ],
  exports: [WEIGHT_CATEGORY_REPOSITORY],
})
export class WeightCategoryModule {}