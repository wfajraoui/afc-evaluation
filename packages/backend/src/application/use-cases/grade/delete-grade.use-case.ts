import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { GRADE_REPOSITORY, GradeRepository } from '@/domain/repositories/grade.repository';

@Injectable()
export class DeleteGradeUseCase {
  constructor(
    @Inject(GRADE_REPOSITORY)
    private readonly gradeRepository: GradeRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const deleted = await this.gradeRepository.delete(id);
    
    if (!deleted) {
      throw new NotFoundException(`Grade with ID ${id} not found`);
    }
  }
}