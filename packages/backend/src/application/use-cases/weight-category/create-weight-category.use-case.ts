import { Injectable, Inject } from '@nestjs/common';
import { WEIGHT_CATEGORY_REPOSITORY, WeightCategoryRepository } from '@/domain/repositories/weight-category.repository';
import { WeightCategory } from '@/domain/entities/weight-category.entity';
import { CreateWeightCategoryDto } from '@/application/dtos/create-weight-category.dto';

@Injectable()
export class CreateWeightCategoryUseCase {
  constructor(
    @Inject(WEIGHT_CATEGORY_REPOSITORY)
    private readonly weightCategoryRepository: WeightCategoryRepository,
  ) {}

  async execute(dto: CreateWeightCategoryDto): Promise<WeightCategory> {
    return await this.weightCategoryRepository.create(dto);
  }
}