import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { EVALUATION_REPOSITORY, EvaluationRepository } from '@/domain/repositories/evaluation.repository';
import { Evaluation } from '@/domain/entities/evaluation.entity';

@Injectable()
export class GetEvaluationByIdUseCase {
  constructor(
    @Inject(EVALUATION_REPOSITORY)
    private readonly evaluationRepository: EvaluationRepository,
  ) {}

  async execute(id: string): Promise<Evaluation> {
    const evaluation = await this.evaluationRepository.findById(id);
    
    if (!evaluation) {
      throw new NotFoundException(`Evaluation with ID ${id} not found`);
    }

    return evaluation;
  }
}