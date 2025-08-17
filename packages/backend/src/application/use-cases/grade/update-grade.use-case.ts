import { Injectable, Inject } from '@nestjs/common';
import { GRADE_REPOSITORY, GradeRepository } from '@/domain/repositories/grade.repository';
import { Grade } from '@/domain/entities/grade.entity';
import { UpdateGradeDto } from '@/application/dtos/update-grade.dto';
import { GradeNotFoundError } from '@/domain/exceptions/grade.exceptions';

@Injectable()
export class UpdateGradeUseCase {
  constructor(
    @Inject(GRADE_REPOSITORY)
    private readonly gradeRepository: GradeRepository,
  ) {}

  async execute(id: string, dto: UpdateGradeDto): Promise<Grade> {
    const updatedGrade = await this.gradeRepository.update(id, dto);
    
    if (!updatedGrade) {
      throw new GradeNotFoundError(id);
    }

    return updatedGrade;
  }
}