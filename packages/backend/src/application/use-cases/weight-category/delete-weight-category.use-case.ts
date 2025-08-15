import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { WEIGHT_CATEGORY_REPOSITORY, WeightCategoryRepository } from '@/domain/repositories/weight-category.repository';

@Injectable()
export class DeleteWeightCategoryUseCase {
  constructor(
    @Inject(WEIGHT_CATEGORY_REPOSITORY)
    private readonly weightCategoryRepository: WeightCategoryRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const deleted = await this.weightCategoryRepository.delete(id);
    
    if (!deleted) {
      throw new NotFoundException(`Weight category with ID ${id} not found`);
    }
  }
}