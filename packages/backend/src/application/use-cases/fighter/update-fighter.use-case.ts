import { DomainException } from "@/domain/exceptions/base.exception";
import { FighterRepository } from "@/domain/repositories/fighter.repository";
import { GradeRepository } from "@/domain/repositories/grade.repository";
import { CompetitorRepository } from "@/domain/repositories/competitor.repository";
import { WeightCategoryRepository } from "@/domain/repositories/weight-category.repository";
import { Fighter } from "@/domain/entities/fighter.entity";
import { UpdateFighterCommand } from "@/application/commands/fighter";
import {
  FighterNotFoundError,
  FighterUpdateFailedError,
} from "@/domain/exceptions/fighter.exceptions";
import { GradeNotFoundError } from "@/domain/exceptions/grade.exceptions";
import { CompetitorNotFoundError } from "@/domain/exceptions/competitor.exceptions";
import { WeightCategoryNotFoundError } from "@/domain/exceptions/weight-category.exceptions";

export class UpdateFighterUseCase {
  constructor(
    private readonly fighterRepository: FighterRepository,
    private readonly gradeRepository: GradeRepository,
    private readonly competitorRepository: CompetitorRepository,
    private readonly weightCategoryRepository: WeightCategoryRepository,
  ) {}

  async execute(id: string, command: UpdateFighterCommand): Promise<Fighter> {
    try {
      const existingFighter = await this.fighterRepository.findById(id);

      if (!existingFighter) {
        throw new FighterNotFoundError(id);
      }

      let grade = existingFighter.grade;
      let competitor = existingFighter.competitor;
      let weightCategory = existingFighter.weightCategory;

      if (command.gradeId) {
        grade = await this.gradeRepository.findById(command.gradeId);
        if (!grade) {
          throw new GradeNotFoundError(command.gradeId);
        }
      }

      if (command.competitorId) {
        competitor = await this.competitorRepository.findById(
          command.competitorId,
        );
        if (!competitor) {
          throw new CompetitorNotFoundError(command.competitorId);
        }
      }

      if (command.weightCategoryId) {
        weightCategory = await this.weightCategoryRepository.findById(
          command.weightCategoryId,
        );
        if (!weightCategory) {
          throw new WeightCategoryNotFoundError(command.weightCategoryId);
        }
      }

      const updatedFighter = new Fighter({
        ...existingFighter,
        firstName: command.firstName ?? existingFighter.firstName,
        lastName: command.lastName ?? existingFighter.lastName,
        birthDate: command.birthDate ?? existingFighter.birthDate,
        photoUrl: command.photoUrl ?? existingFighter.photoUrl,
        gender: command.gender ?? existingFighter.gender,
        palmares: command.palmares ?? existingFighter.palmares,
        documentsUpToDate:
          command.documentsUpToDate ?? existingFighter.documentsUpToDate,
        grade,
        competitor,
        weightCategory,
      });

      return await this.fighterRepository.save(updatedFighter);
    } catch (error) {
      if (error instanceof DomainException) {
        throw error;
      }
      throw new FighterUpdateFailedError(
        id,
        error instanceof Error ? error.message : "Unknown error",
      );
    }
  }
}
