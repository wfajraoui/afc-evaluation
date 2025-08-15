import { FighterRepository } from '@/domain/repositories/fighter.repository';
import { Fighter } from '@/domain/entities/fighter.entity';

export class GetFightersUseCase {
  constructor(
    private readonly fighterRepository: FighterRepository,
  ) {}

  async execute(): Promise<Fighter[]> {
    return await this.fighterRepository.findAll();
  }
}