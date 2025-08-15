import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { EVALUATION_REPOSITORY, EvaluationRepository } from '@/domain/repositories/evaluation.repository';
import { Evaluation } from '@/domain/entities/evaluation.entity';
import { UpdateEvaluationDto } from '@/application/dtos/update-evaluation.dto';

@Injectable()
export class UpdateEvaluationUseCase {
  constructor(
    @Inject(EVALUATION_REPOSITORY)
    private readonly evaluationRepository: EvaluationRepository,
  ) {}

  async execute(id: string, dto: UpdateEvaluationDto): Promise<Evaluation> {
    const updatedEvaluation = await this.evaluationRepository.update(id, dto);
    
    if (!updatedEvaluation) {
      throw new NotFoundException(`Evaluation with ID ${id} not found`);
    }

    return updatedEvaluation;
  }
}