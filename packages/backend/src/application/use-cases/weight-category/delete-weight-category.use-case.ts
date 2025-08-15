import { WeightCategoryRepository } from '@/domain/repositories/weight-category.repository';

export class DeleteWeightCategoryUseCase {
  constructor(
    private readonly weightCategoryRepository: WeightCategoryRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const deleted = await this.weightCategoryRepository.delete(id);
    
    if (!deleted) {
      throw new Error(`Weight category with ID ${id} not found`);
    }
  }
}