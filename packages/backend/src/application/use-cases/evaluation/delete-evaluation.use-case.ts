import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { EVALUATION_REPOSITORY, EvaluationRepository } from '@/domain/repositories/evaluation.repository';

@Injectable()
export class DeleteEvaluationUseCase {
  constructor(
    @Inject(EVALUATION_REPOSITORY)
    private readonly evaluationRepository: EvaluationRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const deleted = await this.evaluationRepository.delete(id);
    
    if (!deleted) {
      throw new NotFoundException(`Evaluation with ID ${id} not found`);
    }
  }
}