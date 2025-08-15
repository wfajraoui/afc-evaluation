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
import { GradeRepository, GRADE_REPOSITORY } from '@/domain/repositories/grade.repository';
import { CreateGradeDto } from '@/application/dtos/create-grade.dto';
import { UpdateGradeDto } from '@/application/dtos/update-grade.dto';

@Controller('grades')
export class GradeController {
  constructor(
    @Inject(GRADE_REPOSITORY)
    private readonly gradeRepository: GradeRepository,
  ) {}

  @Post()
  async create(@Body() createGradeDto: CreateGradeDto) {
    return this.gradeRepository.create(createGradeDto);
  }

  @Get()
  findAll() {
    return this.gradeRepository.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.gradeRepository.findById(id);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateGradeDto: UpdateGradeDto,
  ) {
    return this.gradeRepository.update(id, updateGradeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.gradeRepository.delete(id);
  }
}