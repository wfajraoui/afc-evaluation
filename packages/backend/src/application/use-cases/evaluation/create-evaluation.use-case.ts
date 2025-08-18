import { EvaluationRepository } from '@/domain/repositories/evaluation.repository';
import { Evaluation } from '@/domain/entities/evaluation.entity';
import { CreateEvaluationCommand } from '@/application/commands/evaluation';

export class CreateEvaluationUseCase {
  constructor(
    private readonly evaluationRepository: EvaluationRepository,
  ) {}

  async execute(command: CreateEvaluationCommand): Promise<Evaluation> {
    const evaluation = new Evaluation({
      fighterId: command.fighterId,
      technicalSkills: command.technicalSkills,
      physicalSkills: command.physicalSkills,
      mentalBehavioralSkills: command.mentalBehavioralSkills,
      strategicSkills: command.strategicSkills,
      weightRegularity: command.weightRegularity,
      fightAptitude: command.fightAptitude,
    });
    
    return await this.evaluationRepository.save(evaluation);
  }
}