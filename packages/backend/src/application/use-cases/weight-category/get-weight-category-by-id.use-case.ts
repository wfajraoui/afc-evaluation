import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { WEIGHT_CATEGORY_REPOSITORY, WeightCategoryRepository } from '@/domain/repositories/weight-category.repository';
import { WeightCategory } from '@/domain/entities/weight-category.entity';

@Injectable()
export class GetWeightCategoryByIdUseCase {
  constructor(
    @Inject(WEIGHT_CATEGORY_REPOSITORY)
    private readonly weightCategoryRepository: WeightCategoryRepository,
  ) {}

  async execute(id: string): Promise<WeightCategory> {
    const weightCategory = await this.weightCategoryRepository.findById(id);
    
    if (!weightCategory) {
      throw new NotFoundException(`Weight category with ID ${id} not found`);
    }

    return weightCategory;
  }
}