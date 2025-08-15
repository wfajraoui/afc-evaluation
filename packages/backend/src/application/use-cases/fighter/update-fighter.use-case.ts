import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { FIGHTER_REPOSITORY, FighterRepository } from '@/domain/repositories/fighter.repository';
import { Fighter } from '@/domain/entities/fighter.entity';
import { UpdateFighterDto } from '@/application/dtos/update-fighter.dto';

@Injectable()
export class UpdateFighterUseCase {
  constructor(
    @Inject(FIGHTER_REPOSITORY)
    private readonly fighterRepository: FighterRepository,
  ) {}

  async execute(id: string, dto: UpdateFighterDto, photoUrl?: string): Promise<Fighter> {
    const updateData: any = { ...dto };

    if (dto.birthDate) {
      updateData.birthDate = new Date(dto.birthDate);
    }

    if (photoUrl) {
      updateData.photoUrl = photoUrl;
    }

    const updatedFighter = await this.fighterRepository.update(id, updateData);
    
    if (!updatedFighter) {
      throw new NotFoundException(`Fighter with ID ${id} not found`);
    }

    return updatedFighter;
  }
}