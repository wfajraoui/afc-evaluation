import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { WEIGHT_CATEGORY_REPOSITORY, WeightCategoryRepository } from '@/domain/repositories/weight-category.repository';
import { WeightCategory } from '@/domain/entities/weight-category.entity';
import { UpdateWeightCategoryDto } from '@/application/dtos/update-weight-category.dto';

@Injectable()
export class UpdateWeightCategoryUseCase {
  constructor(
    @Inject(WEIGHT_CATEGORY_REPOSITORY)
    private readonly weightCategoryRepository: WeightCategoryRepository,
  ) {}

  async execute(id: string, dto: UpdateWeightCategoryDto): Promise<WeightCategory> {
    const updatedWeightCategory = await this.weightCategoryRepository.update(id, dto);
    
    if (!updatedWeightCategory) {
      throw new NotFoundException(`Weight category with ID ${id} not found`);
    }

    return updatedWeightCategory;
  }
}