import { Injectable, Inject } from '@nestjs/common';
import { GRADE_REPOSITORY, GradeRepository } from '@/domain/repositories/grade.repository';
import { Grade } from '@/domain/entities/grade.entity';

@Injectable()
export class GetGradesUseCase {
  constructor(
    @Inject(GRADE_REPOSITORY)
    private readonly gradeRepository: GradeRepository,
  ) {}

  async execute(): Promise<Grade[]> {
    return await this.gradeRepository.findAll();
  }
}