import { EvaluationRepository } from '@/domain/repositories/evaluation.repository';
import { Evaluation } from '@/domain/entities/evaluation.entity';

export class GetEvaluationsUseCase {
  constructor(
    private readonly evaluationRepository: EvaluationRepository,
  ) {}

  async execute(): Promise<Evaluation[]> {
    return await this.evaluationRepository.findAll();
  }
}