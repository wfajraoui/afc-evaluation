import { WeightCategoryRepository } from '@/domain/repositories/weight-category.repository';
import { WeightCategory } from '@/domain/entities/weight-category.entity';

export class GetWeightCategoriesUseCase {
  constructor(
    private readonly weightCategoryRepository: WeightCategoryRepository,
  ) {}

  async execute(): Promise<WeightCategory[]> {
    return await this.weightCategoryRepository.findAll();
  }
}