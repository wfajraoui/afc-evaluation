import { Injectable, Inject } from '@nestjs/common';
import { EVALUATION_REPOSITORY, EvaluationRepository } from '@/domain/repositories/evaluation.repository';
import { Evaluation } from '@/domain/entities/evaluation.entity';

@Injectable()
export class GetEvaluationsUseCase {
  constructor(
    @Inject(EVALUATION_REPOSITORY)
    private readonly evaluationRepository: EvaluationRepository,
  ) {}

  async execute(): Promise<Evaluation[]> {
    return await this.evaluationRepository.findAll();
  }
}