import { GradeRepository } from '@/domain/repositories/grade.repository';
import { Grade } from '@/domain/entities/grade.entity';
import { CreateGradeCommand } from '@/application/commands/grade';

export class CreateGradeUseCase {
  constructor(
    private readonly gradeRepository: GradeRepository,
  ) {}

  async execute(command: CreateGradeCommand): Promise<Grade> {
    const grade = new Grade({
      name: command.name,
    });
    return await this.gradeRepository.save(grade);
  }
}