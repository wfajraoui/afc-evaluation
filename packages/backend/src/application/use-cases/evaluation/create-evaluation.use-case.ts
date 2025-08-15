import { EvaluationRepository } from '@/domain/repositories/evaluation.repository';
import { Evaluation } from '@/domain/entities/evaluation.entity';
import { CreateEvaluationDto } from '@/application/dtos/create-evaluation.dto';

export class CreateEvaluationUseCase {
  constructor(
    private readonly evaluationRepository: EvaluationRepository,
  ) {}

  async execute(dto: CreateEvaluationDto): Promise<Evaluation> {
    return await this.evaluationRepository.create(dto);
  }
}