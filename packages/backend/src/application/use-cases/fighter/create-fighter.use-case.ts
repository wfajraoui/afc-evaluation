import { Injectable, Inject } from '@nestjs/common';
import { FIGHTER_REPOSITORY, FighterRepository } from '@/domain/repositories/fighter.repository';
import { Fighter } from '@/domain/entities/fighter.entity';
import { CreateFighterDto } from '@/application/dtos/create-fighter.dto';

@Injectable()
export class CreateFighterUseCase {
  constructor(
    @Inject(FIGHTER_REPOSITORY)
    private readonly fighterRepository: FighterRepository,
  ) {}

  async execute(dto: CreateFighterDto, photoUrl?: string): Promise<Fighter> {
    const fighterData = {
      ...dto,
      birthDate: new Date(dto.birthDate),
      photoUrl,
      documentsUpToDate: dto.documentsUpToDate || false,
    };

    return await this.fighterRepository.create(fighterData);
  }
}