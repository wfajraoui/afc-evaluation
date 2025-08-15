import { WeightCategoryRepository } from '@/domain/repositories/weight-category.repository';
import { WeightCategory } from '@/domain/entities/weight-category.entity';

export class GetWeightCategoryByIdUseCase {
  constructor(
    private readonly weightCategoryRepository: WeightCategoryRepository,
  ) {}

  async execute(id: string): Promise<WeightCategory> {
    const weightCategory = await this.weightCategoryRepository.findById(id);
    
    if (!weightCategory) {
      throw new Error(`Weight category with ID ${id} not found`);
    }

    return weightCategory;
  }
}