import { Injectable, Inject } from '@nestjs/common';
import { EVALUATION_REPOSITORY, EvaluationRepository } from '@/domain/repositories/evaluation.repository';
import { Evaluation } from '@/domain/entities/evaluation.entity';
import { CreateEvaluationDto } from '@/application/dtos/create-evaluation.dto';

@Injectable()
export class CreateEvaluationUseCase {
  constructor(
    @Inject(EVALUATION_REPOSITORY)
    private readonly evaluationRepository: EvaluationRepository,
  ) {}

  async execute(dto: CreateEvaluationDto): Promise<Evaluation> {
    return await this.evaluationRepository.create(dto);
  }
}