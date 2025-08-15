import { Injectable, Inject } from '@nestjs/common';
import { GRADE_REPOSITORY, GradeRepository } from '@/domain/repositories/grade.repository';
import { Grade } from '@/domain/entities/grade.entity';
import { CreateGradeDto } from '@/application/dtos/create-grade.dto';

@Injectable()
export class CreateGradeUseCase {
  constructor(
    @Inject(GRADE_REPOSITORY)
    private readonly gradeRepository: GradeRepository,
  ) {}

  async execute(dto: CreateGradeDto): Promise<Grade> {
    return await this.gradeRepository.create(dto);
  }
}