import { Injectable, Inject } from '@nestjs/common';
import { WEIGHT_CATEGORY_REPOSITORY, WeightCategoryRepository } from '@/domain/repositories/weight-category.repository';
import { WeightCategory } from '@/domain/entities/weight-category.entity';

@Injectable()
export class GetWeightCategoriesUseCase {
  constructor(
    @Inject(WEIGHT_CATEGORY_REPOSITORY)
    private readonly weightCategoryRepository: WeightCategoryRepository,
  ) {}

  async execute(): Promise<WeightCategory[]> {
    return await this.weightCategoryRepository.findAll();
  }
}