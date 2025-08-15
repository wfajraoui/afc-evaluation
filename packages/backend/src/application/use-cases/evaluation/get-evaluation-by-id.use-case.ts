import { EvaluationRepository } from '@/domain/repositories/evaluation.repository';
import { Evaluation } from '@/domain/entities/evaluation.entity';

export class GetEvaluationByIdUseCase {
  constructor(
    private readonly evaluationRepository: EvaluationRepository,
  ) {}

  async execute(id: string): Promise<Evaluation> {
    const evaluation = await this.evaluationRepository.findById(id);
    
    if (!evaluation) {
      throw new Error(`Evaluation with ID ${id} not found`);
    }

    return evaluation;
  }
}