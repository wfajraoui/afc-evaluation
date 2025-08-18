import { WeightCategoryRepository } from '@/domain/repositories/weight-category.repository';
import { WeightCategory } from '@/domain/entities/weight-category.entity';
import { UpdateWeightCategoryCommand } from '@/application/commands/weight-category';
import { WeightCategoryNotFoundError } from '@/domain/exceptions/weight-category.exceptions';

export class UpdateWeightCategoryUseCase {
  constructor(
    private readonly weightCategoryRepository: WeightCategoryRepository,
  ) {}

  async execute(id: string, command: UpdateWeightCategoryCommand): Promise<WeightCategory> {
    const existingWeightCategory = await this.weightCategoryRepository.findById(id);
    
    if (!existingWeightCategory) {
      throw new WeightCategoryNotFoundError(id);
    }

    const updatedWeightCategory = new WeightCategory({
      ...existingWeightCategory,
      name: command.name ?? existingWeightCategory.name,
    });

    return await this.weightCategoryRepository.save(updatedWeightCategory);
  }
}