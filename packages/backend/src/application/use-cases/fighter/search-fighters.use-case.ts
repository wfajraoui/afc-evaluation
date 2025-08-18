import { FighterRepository } from "@/domain/repositories/fighter.repository";
import { Fighter } from "@/domain/entities/fighter.entity";
import { PaginationOptions, PaginatedResult } from "@afc-evaluation/shared";

export class SearchFightersUseCase {
  constructor(private readonly fighterRepository: FighterRepository) {}

  async execute(
    options: PaginationOptions,
    keyword?: string,
  ): Promise<PaginatedResult<Fighter>> {
    return this.fighterRepository.searchPaginated(options, keyword?.trim());
  }
}
