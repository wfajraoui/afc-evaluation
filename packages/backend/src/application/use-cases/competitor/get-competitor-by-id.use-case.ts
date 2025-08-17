import { Injectable, Inject } from '@nestjs/common';
import { COMPETITOR_REPOSITORY, CompetitorRepository } from '@/domain/repositories/competitor.repository';
import { Competitor } from '@/domain/entities/competitor.entity';
import { CompetitorNotFoundError } from '@/domain/exceptions/competitor.exceptions';

@Injectable()
export class GetCompetitorByIdUseCase {
  constructor(
    @Inject(COMPETITOR_REPOSITORY)
    private readonly competitorRepository: CompetitorRepository,
  ) {}

  async execute(id: string): Promise<Competitor> {
    const competitor = await this.competitorRepository.findById(id);
    
    if (!competitor) {
      throw new CompetitorNotFoundError(id);
    }

    return competitor;
  }
}