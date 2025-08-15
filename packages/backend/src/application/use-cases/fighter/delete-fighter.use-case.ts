import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { FIGHTER_REPOSITORY, FighterRepository } from '@/domain/repositories/fighter.repository';

@Injectable()
export class DeleteFighterUseCase {
  constructor(
    @Inject(FIGHTER_REPOSITORY)
    private readonly fighterRepository: FighterRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const deleted = await this.fighterRepository.delete(id);
    
    if (!deleted) {
      throw new NotFoundException(`Fighter with ID ${id} not found`);
    }
  }
}