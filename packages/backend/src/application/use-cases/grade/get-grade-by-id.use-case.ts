import { Injectable, Inject } from '@nestjs/common';
import { GRADE_REPOSITORY, GradeRepository } from '@/domain/repositories/grade.repository';
import { Grade } from '@/domain/entities/grade.entity';
import { GradeNotFoundError } from '@/domain/exceptions/grade.exceptions';

@Injectable()
export class GetGradeByIdUseCase {
  constructor(
    @Inject(GRADE_REPOSITORY)
    private readonly gradeRepository: GradeRepository,
  ) {}

  async execute(id: string): Promise<Grade> {
    const grade = await this.gradeRepository.findById(id);
    
    if (!grade) {
      throw new GradeNotFoundError(id);
    }

    return grade;
  }
}