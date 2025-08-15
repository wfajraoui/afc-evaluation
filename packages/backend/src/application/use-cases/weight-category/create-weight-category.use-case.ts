import { WeightCategoryRepository } from "@/domain/repositories/weight-category.repository";
import { WeightCategory } from "@/domain/entities/weight-category.entity";
import { CreateWeightCategoryDto } from "@/application/dtos/create-weight-category.dto";

export class CreateWeightCategoryUseCase {
  constructor(
    private readonly weightCategoryRepository: WeightCategoryRepository,
  ) {}

  async execute(dto: CreateWeightCategoryDto): Promise<WeightCategory> {
    return await this.weightCategoryRepository.create(dto);
  }
}
