import {
  WEIGHT_CATEGORY_REPOSITORY,
  WeightCategoryRepository,
} from "@/domain/repositories/weight-category.repository";
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Inject,
} from "@nestjs/common";
import { CreateWeightCategoryDto } from "@/presentation/dtos/create-weight-category.dto";
import { UpdateWeightCategoryDto } from "@/presentation/dtos/update-weight-category.dto";
import {
  CreateWeightCategoryUseCase,
  GetWeightCategoriesUseCase,
  GetWeightCategoryByIdUseCase,
  UpdateWeightCategoryUseCase,
  DeleteWeightCategoryUseCase,
} from "@/application/use-cases/weight-category";

@Controller("weight-categories")
export class WeightCategoryController {
  constructor(
    @Inject(WEIGHT_CATEGORY_REPOSITORY)
    private readonly weightCategoryRepository: WeightCategoryRepository,
  ) {}

  @Post()
  async create(@Body() createWeightCategoryDto: CreateWeightCategoryDto) {
    const createWeightCategoryUseCase = new CreateWeightCategoryUseCase(
      this.weightCategoryRepository,
    );
    return createWeightCategoryUseCase.execute(createWeightCategoryDto);
  }

  @Get()
  findAll() {
    const getWeightCategoriesUseCase = new GetWeightCategoriesUseCase(
      this.weightCategoryRepository,
    );
    return getWeightCategoriesUseCase.execute();
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    const getWeightCategoryByIdUseCase = new GetWeightCategoryByIdUseCase(
      this.weightCategoryRepository,
    );
    return getWeightCategoryByIdUseCase.execute(id);
  }

  @Patch(":id")
  async update(
    @Param("id") id: string,
    @Body() updateWeightCategoryDto: UpdateWeightCategoryDto,
  ) {
    const updateWeightCategoryUseCase = new UpdateWeightCategoryUseCase(
      this.weightCategoryRepository,
    );
    return updateWeightCategoryUseCase.execute(id, updateWeightCategoryDto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    const deleteWeightCategoryUseCase = new DeleteWeightCategoryUseCase(
      this.weightCategoryRepository,
    );
    return deleteWeightCategoryUseCase.execute(id);
  }
}
