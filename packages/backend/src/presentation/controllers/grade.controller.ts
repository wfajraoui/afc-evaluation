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
import { CreateGradeDto } from '@/presentation/dtos/create-grade.dto';
import { UpdateGradeDto } from '@/presentation/dtos/update-grade.dto';
import {
  CreateGradeUseCase,
  GetGradesUseCase,
  GetGradeByIdUseCase,
  UpdateGradeUseCase,
  DeleteGradeUseCase,
} from '@/application/use-cases/grade';
import { GRADE_REPOSITORY, GradeRepository } from '@/domain/repositories/grade.repository';

@Controller('grades')
export class GradeController {
  constructor(
    @Inject(GRADE_REPOSITORY)
    private readonly gradeRepository: GradeRepository,
  ) {}

  @Post()
  async create(@Body() createGradeDto: CreateGradeDto) {
    const createGradeUseCase = new CreateGradeUseCase(this.gradeRepository);
    return createGradeUseCase.execute(createGradeDto);
  }

  @Get()
  findAll() {
    const getGradesUseCase = new GetGradesUseCase(this.gradeRepository);
    return getGradesUseCase.execute();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    const getGradeByIdUseCase = new GetGradeByIdUseCase(this.gradeRepository);
    return getGradeByIdUseCase.execute(id);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateGradeDto: UpdateGradeDto,
  ) {
    const updateGradeUseCase = new UpdateGradeUseCase(this.gradeRepository);
    return updateGradeUseCase.execute(id, updateGradeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    const deleteGradeUseCase = new DeleteGradeUseCase(this.gradeRepository);
    return deleteGradeUseCase.execute(id);
  }
}
