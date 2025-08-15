import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { GRADE_REPOSITORY, GradeRepository } from '@/domain/repositories/grade.repository';
import { Grade } from '@/domain/entities/grade.entity';
import { UpdateGradeDto } from '@/application/dtos/update-grade.dto';

@Injectable()
export class UpdateGradeUseCase {
  constructor(
    @Inject(GRADE_REPOSITORY)
    private readonly gradeRepository: GradeRepository,
  ) {}

  async execute(id: string, dto: UpdateGradeDto): Promise<Grade> {
    const updatedGrade = await this.gradeRepository.update(id, dto);
    
    if (!updatedGrade) {
      throw new NotFoundException(`Grade with ID ${id} not found`);
    }

    return updatedGrade;
  }
}