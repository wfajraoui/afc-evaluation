import { FighterRepository } from '@/domain/repositories/fighter.repository';

export class DeleteFighterUseCase {
  constructor(
    private readonly fighterRepository: FighterRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const deleted = await this.fighterRepository.delete(id);
    
    if (!deleted) {
      throw new Error(`Fighter with ID ${id} not found`);
    }
  }
}