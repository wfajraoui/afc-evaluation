import { WeightCategoryRepository } from '@/domain/repositories/weight-category.repository';
import { WeightCategoryNotFoundError } from '@/domain/exceptions/weight-category.exceptions';

export class DeleteWeightCategoryUseCase {
  constructor(
    private readonly weightCategoryRepository: WeightCategoryRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const deleted = await this.weightCategoryRepository.delete(id);
    
    if (!deleted) {
      throw new WeightCategoryNotFoundError(id);
    }
  }
}