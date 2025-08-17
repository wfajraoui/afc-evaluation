import { FighterRepository } from "@/domain/repositories/fighter.repository";
import { Fighter } from "@/domain/entities/fighter.entity";
import { UpdateFighterDto } from "@/application/dtos/update-fighter.dto";
import { FighterNotFoundError } from "@/domain/exceptions/fighter.exceptions";

export class UpdateFighterUseCase {
  constructor(private readonly fighterRepository: FighterRepository) {}

  async execute(
    id: string,
    dto: UpdateFighterDto,
    photoUrl?: string,
  ): Promise<Fighter> {
    const updateData: any = { ...dto };

    if (dto.birthDate) {
      updateData.birthDate = new Date(dto.birthDate);
    }

    if (photoUrl) {
      updateData.photoUrl = photoUrl;
    }

    const updatedFighter = await this.fighterRepository.update(id, updateData);

    if (!updatedFighter) {
      throw new FighterNotFoundError(id);
    }

    return updatedFighter;
  }
}
