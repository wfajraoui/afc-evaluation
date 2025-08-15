import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { CreateWeightCategoryDto } from '@/application/dtos/create-weight-category.dto';
import { UpdateWeightCategoryDto } from '@/application/dtos/update-weight-category.dto';
import {
  CreateWeightCategoryUseCase,
  GetWeightCategoriesUseCase,
  GetWeightCategoryByIdUseCase,
  UpdateWeightCategoryUseCase,
  DeleteWeightCategoryUseCase,
} from '@/application/use-cases/weight-category';

@Controller('weight-categories')
export class WeightCategoryController {
  constructor(
    private readonly createWeightCategoryUseCase: CreateWeightCategoryUseCase,
    private readonly getWeightCategoriesUseCase: GetWeightCategoriesUseCase,
    private readonly getWeightCategoryByIdUseCase: GetWeightCategoryByIdUseCase,
    private readonly updateWeightCategoryUseCase: UpdateWeightCategoryUseCase,
    private readonly deleteWeightCategoryUseCase: DeleteWeightCategoryUseCase,
  ) {}

  @Post()
  async create(@Body() createWeightCategoryDto: CreateWeightCategoryDto) {
    return this.createWeightCategoryUseCase.execute(createWeightCategoryDto);
  }

  @Get()
  findAll() {
    return this.getWeightCategoriesUseCase.execute();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.getWeightCategoryByIdUseCase.execute(id);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateWeightCategoryDto: UpdateWeightCategoryDto,
  ) {
    return this.updateWeightCategoryUseCase.execute(id, updateWeightCategoryDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.deleteWeightCategoryUseCase.execute(id);
  }
}