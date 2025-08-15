import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { CreateGradeDto } from '@/application/dtos/create-grade.dto';
import { UpdateGradeDto } from '@/application/dtos/update-grade.dto';
import {
  CreateGradeUseCase,
  GetGradesUseCase,
  GetGradeByIdUseCase,
  UpdateGradeUseCase,
  DeleteGradeUseCase,
} from '@/application/use-cases/grade';

@Controller('grades')
export class GradeController {
  constructor(
    private readonly createGradeUseCase: CreateGradeUseCase,
    private readonly getGradesUseCase: GetGradesUseCase,
    private readonly getGradeByIdUseCase: GetGradeByIdUseCase,
    private readonly updateGradeUseCase: UpdateGradeUseCase,
    private readonly deleteGradeUseCase: DeleteGradeUseCase,
  ) {}

  @Post()
  async create(@Body() createGradeDto: CreateGradeDto) {
    return this.createGradeUseCase.execute(createGradeDto);
  }

  @Get()
  findAll() {
    return this.getGradesUseCase.execute();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.getGradeByIdUseCase.execute(id);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateGradeDto: UpdateGradeDto,
  ) {
    return this.updateGradeUseCase.execute(id, updateGradeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.deleteGradeUseCase.execute(id);
  }
}