import { FighterRepository } from '@/domain/repositories/fighter.repository';
import { Fighter } from '@/domain/entities/fighter.entity';

export class SearchFightersUseCase {
  constructor(
    private readonly fighterRepository: FighterRepository,
  ) {}

  async execute(keyword: string): Promise<Fighter[]> {
    if (!keyword || keyword.trim().length === 0) {
      return this.fighterRepository.findAll();
    }
    
    return this.fighterRepository.search(keyword.trim());
  }
}