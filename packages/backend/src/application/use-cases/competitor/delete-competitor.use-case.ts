import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { COMPETITOR_REPOSITORY, CompetitorRepository } from '@/domain/repositories/competitor.repository';

@Injectable()
export class DeleteCompetitorUseCase {
  constructor(
    @Inject(COMPETITOR_REPOSITORY)
    private readonly competitorRepository: CompetitorRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const deleted = await this.competitorRepository.delete(id);
    
    if (!deleted) {
      throw new NotFoundException(`Competitor with ID ${id} not found`);
    }
  }
}