import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Inject,
} from '@nestjs/common';
import { WeightCategoryRepository, WEIGHT_CATEGORY_REPOSITORY } from '@/domain/repositories/weight-category.repository';
import { CreateWeightCategoryDto } from '@/application/dtos/create-weight-category.dto';
import { UpdateWeightCategoryDto } from '@/application/dtos/update-weight-category.dto';

@Controller('weight-categories')
export class WeightCategoryController {
  constructor(
    @Inject(WEIGHT_CATEGORY_REPOSITORY)
    private readonly weightCategoryRepository: WeightCategoryRepository,
  ) {}

  @Post()
  async create(@Body() createWeightCategoryDto: CreateWeightCategoryDto) {
    return this.weightCategoryRepository.create(createWeightCategoryDto);
  }

  @Get()
  findAll() {
    return this.weightCategoryRepository.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.weightCategoryRepository.findById(id);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateWeightCategoryDto: UpdateWeightCategoryDto,
  ) {
    return this.weightCategoryRepository.update(id, updateWeightCategoryDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.weightCategoryRepository.delete(id);
  }
}