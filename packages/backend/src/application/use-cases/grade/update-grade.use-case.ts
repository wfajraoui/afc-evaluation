import { GradeRepository } from '@/domain/repositories/grade.repository';
import { Grade } from '@/domain/entities/grade.entity';
import { UpdateGradeCommand } from '@/application/commands/grade';
import { GradeNotFoundError } from '@/domain/exceptions/grade.exceptions';

export class UpdateGradeUseCase {
  constructor(
    private readonly gradeRepository: GradeRepository,
  ) {}

  async execute(id: string, command: UpdateGradeCommand): Promise<Grade> {
    const existingGrade = await this.gradeRepository.findById(id);
    
    if (!existingGrade) {
      throw new GradeNotFoundError(id);
    }

    const updatedGrade = new Grade({
      ...existingGrade,
      name: command.name ?? existingGrade.name,
    });

    return await this.gradeRepository.save(updatedGrade);
  }
}