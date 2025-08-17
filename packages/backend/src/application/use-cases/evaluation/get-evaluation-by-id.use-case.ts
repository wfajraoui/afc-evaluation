import { EvaluationRepository } from '@/domain/repositories/evaluation.repository';
import { Evaluation } from '@/domain/entities/evaluation.entity';
import { EvaluationNotFoundError } from '@/domain/exceptions/evaluation.exceptions';

export class GetEvaluationByIdUseCase {
  constructor(
    private readonly evaluationRepository: EvaluationRepository,
  ) {}

  async execute(id: string): Promise<Evaluation> {
    const evaluation = await this.evaluationRepository.findById(id);
    
    if (!evaluation) {
      throw new EvaluationNotFoundError(id);
    }

    return evaluation;
  }
}