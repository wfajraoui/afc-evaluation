import { Injectable, Inject } from '@nestjs/common';
import { GRADE_REPOSITORY, GradeRepository } from '@/domain/repositories/grade.repository';
import { GradeNotFoundError } from '@/domain/exceptions/grade.exceptions';

@Injectable()
export class DeleteGradeUseCase {
  constructor(
    @Inject(GRADE_REPOSITORY)
    private readonly gradeRepository: GradeRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const deleted = await this.gradeRepository.delete(id);
    
    if (!deleted) {
      throw new GradeNotFoundError(id);
    }
  }
}