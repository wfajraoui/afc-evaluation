import { DomainException } from "@/domain/exceptions/base.exception";
import { FighterRepository } from "@/domain/repositories/fighter.repository";
import { GradeRepository } from "@/domain/repositories/grade.repository";
import { CompetitorRepository } from "@/domain/repositories/competitor.repository";
import { WeightCategoryRepository } from "@/domain/repositories/weight-category.repository";
import { Fighter } from "@/domain/entities/fighter.entity";
import { CreateFighterCommand } from "@/application/commands/fighter";
import { FighterCreationFailedError } from "@/domain/exceptions/fighter.exceptions";
import { GradeNotFoundError } from "@/domain/exceptions/grade.exceptions";
import { CompetitorNotFoundError } from "@/domain/exceptions/competitor.exceptions";
import { WeightCategoryNotFoundError } from "@/domain/exceptions/weight-category.exceptions";

export class CreateFighterUseCase {
  constructor(
    private readonly fighterRepository: FighterRepository,
    private readonly gradeRepository: GradeRepository,
    private readonly competitorRepository: CompetitorRepository,
    private readonly weightCategoryRepository: WeightCategoryRepository,
  ) {}

  async execute(command: CreateFighterCommand): Promise<Fighter> {
    try {
      // Validate that all related entities exist
      const [grade, competitor, weightCategory] = await Promise.all([
        this.gradeRepository.findById(command.gradeId),
        this.competitorRepository.findById(command.competitorId),
        this.weightCategoryRepository.findById(command.weightCategoryId),
      ]);

      if (!grade) {
        throw new GradeNotFoundError(command.gradeId);
      }
      if (!competitor) {
        throw new CompetitorNotFoundError(command.competitorId);
      }
      if (!weightCategory) {
        throw new WeightCategoryNotFoundError(command.weightCategoryId);
      }

      const fighter = new Fighter({
        firstName: command.firstName,
        lastName: command.lastName,
        birthDate: command.birthDate,
        photoUrl: command.photoUrl,
        gender: command.gender,
        palmares: command.palmares,
        documentsUpToDate: command.documentsUpToDate,
        grade,
        competitor,
        weightCategory,
      });

      return await this.fighterRepository.save(fighter);
    } catch (error) {
      if (error instanceof DomainException) {
        throw error;
      }
      throw new FighterCreationFailedError(
        error instanceof Error ? error.message : "Unknown error",
      );
    }
  }
}
