import { EvaluationRepository } from '@/domain/repositories/evaluation.repository';
import { Evaluation } from '@/domain/entities/evaluation.entity';
import { UpdateEvaluationCommand } from '@/application/commands/evaluation';
import { EvaluationNotFoundError } from '@/domain/exceptions/evaluation.exceptions';

export class UpdateEvaluationUseCase {
  constructor(
    private readonly evaluationRepository: EvaluationRepository,
  ) {}

  async execute(id: string, command: UpdateEvaluationCommand): Promise<Evaluation> {
    const existingEvaluation = await this.evaluationRepository.findById(id);
    
    if (!existingEvaluation) {
      throw new EvaluationNotFoundError(id);
    }

    const updatedEvaluation = new Evaluation({
      ...existingEvaluation,
      fighterId: command.fighterId ?? existingEvaluation.fighterId,
      technicalSkills: command.technicalSkills ?? existingEvaluation.technicalSkills,
      physicalSkills: command.physicalSkills ?? existingEvaluation.physicalSkills,
      mentalBehavioralSkills: command.mentalBehavioralSkills ?? existingEvaluation.mentalBehavioralSkills,
      strategicSkills: command.strategicSkills ?? existingEvaluation.strategicSkills,
      weightRegularity: command.weightRegularity ?? existingEvaluation.weightRegularity,
      fightAptitude: command.fightAptitude ?? existingEvaluation.fightAptitude,
    });

    return await this.evaluationRepository.save(updatedEvaluation);
  }
}