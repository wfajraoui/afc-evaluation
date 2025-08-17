import { WeightCategoryRepository } from '@/domain/repositories/weight-category.repository';
import { WeightCategory } from '@/domain/entities/weight-category.entity';
import { UpdateWeightCategoryDto } from '@/application/dtos/update-weight-category.dto';
import { WeightCategoryNotFoundError } from '@/domain/exceptions/weight-category.exceptions';

export class UpdateWeightCategoryUseCase {
  constructor(
    private readonly weightCategoryRepository: WeightCategoryRepository,
  ) {}

  async execute(id: string, dto: UpdateWeightCategoryDto): Promise<WeightCategory> {
    const updatedWeightCategory = await this.weightCategoryRepository.update(id, dto);
    
    if (!updatedWeightCategory) {
      throw new WeightCategoryNotFoundError(id);
    }

    return updatedWeightCategory;
  }
}