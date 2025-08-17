import { Injectable, Inject } from '@nestjs/common';
import { EVALUATION_REPOSITORY, EvaluationRepository } from '@/domain/repositories/evaluation.repository';
import { EvaluationNotFoundError } from '@/domain/exceptions/evaluation.exceptions';

@Injectable()
export class DeleteEvaluationUseCase {
  constructor(
    @Inject(EVALUATION_REPOSITORY)
    private readonly evaluationRepository: EvaluationRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const deleted = await this.evaluationRepository.delete(id);
    
    if (!deleted) {
      throw new EvaluationNotFoundError(id);
    }
  }
}