import { FighterRepository } from '@/domain/repositories/fighter.repository';
import { FighterNotFoundError } from '@/domain/exceptions/fighter.exceptions';

export class DeleteFighterUseCase {
  constructor(
    private readonly fighterRepository: FighterRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const deleted = await this.fighterRepository.delete(id);
    
    if (!deleted) {
      throw new FighterNotFoundError(id);
    }
  }
}