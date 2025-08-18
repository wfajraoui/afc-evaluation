import { WeightCategoryRepository } from "@/domain/repositories/weight-category.repository";
import { WeightCategory } from "@/domain/entities/weight-category.entity";
import { CreateWeightCategoryCommand } from "@/application/commands/weight-category";

export class CreateWeightCategoryUseCase {
  constructor(
    private readonly weightCategoryRepository: WeightCategoryRepository,
  ) {}

  async execute(command: CreateWeightCategoryCommand): Promise<WeightCategory> {
    const weightCategory = new WeightCategory({
      name: command.name,
    });
    return await this.weightCategoryRepository.save(weightCategory);
  }
}
