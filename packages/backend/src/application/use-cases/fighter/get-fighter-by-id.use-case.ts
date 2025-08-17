import { FighterRepository } from '@/domain/repositories/fighter.repository';
import { Fighter } from '@/domain/entities/fighter.entity';
import { FighterNotFoundError } from '@/domain/exceptions/fighter.exceptions';

export class GetFighterByIdUseCase {
  constructor(
    private readonly fighterRepository: FighterRepository,
  ) {}

  async execute(id: string): Promise<Fighter> {
    const fighter = await this.fighterRepository.findById(id);
    
    if (!fighter) {
      throw new FighterNotFoundError(id);
    }

    return fighter;
  }
}