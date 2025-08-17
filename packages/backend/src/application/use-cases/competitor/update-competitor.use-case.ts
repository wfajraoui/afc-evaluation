import { Injectable, Inject } from '@nestjs/common';
import { COMPETITOR_REPOSITORY, CompetitorRepository } from '@/domain/repositories/competitor.repository';
import { Competitor } from '@/domain/entities/competitor.entity';
import { UpdateCompetitorDto } from '@/application/dtos/update-competitor.dto';
import { CompetitorNotFoundError } from '@/domain/exceptions/competitor.exceptions';

@Injectable()
export class UpdateCompetitorUseCase {
  constructor(
    @Inject(COMPETITOR_REPOSITORY)
    private readonly competitorRepository: CompetitorRepository,
  ) {}

  async execute(id: string, dto: UpdateCompetitorDto): Promise<Competitor> {
    const updatedCompetitor = await this.competitorRepository.update(id, dto);
    
    if (!updatedCompetitor) {
      throw new CompetitorNotFoundError(id);
    }

    return updatedCompetitor;
  }
}