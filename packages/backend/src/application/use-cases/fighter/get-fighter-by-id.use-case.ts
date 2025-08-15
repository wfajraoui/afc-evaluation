import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { FIGHTER_REPOSITORY, FighterRepository } from '@/domain/repositories/fighter.repository';
import { Fighter } from '@/domain/entities/fighter.entity';

@Injectable()
export class GetFighterByIdUseCase {
  constructor(
    @Inject(FIGHTER_REPOSITORY)
    private readonly fighterRepository: FighterRepository,
  ) {}

  async execute(id: string): Promise<Fighter> {
    const fighter = await this.fighterRepository.findById(id);
    
    if (!fighter) {
      throw new NotFoundException(`Fighter with ID ${id} not found`);
    }

    return fighter;
  }
}