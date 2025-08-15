import { Injectable, Inject } from '@nestjs/common';
import { FIGHTER_REPOSITORY, FighterRepository } from '@/domain/repositories/fighter.repository';
import { Fighter } from '@/domain/entities/fighter.entity';

@Injectable()
export class GetFightersUseCase {
  constructor(
    @Inject(FIGHTER_REPOSITORY)
    private readonly fighterRepository: FighterRepository,
  ) {}

  async execute(): Promise<Fighter[]> {
    return await this.fighterRepository.findAll();
  }
}