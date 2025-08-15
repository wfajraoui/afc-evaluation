import { Injectable, Inject } from '@nestjs/common';
import { COMPETITOR_REPOSITORY, CompetitorRepository } from '@/domain/repositories/competitor.repository';
import { Competitor } from '@/domain/entities/competitor.entity';
import { CreateCompetitorDto } from '@/application/dtos/create-competitor.dto';

@Injectable()
export class CreateCompetitorUseCase {
  constructor(
    @Inject(COMPETITOR_REPOSITORY)
    private readonly competitorRepository: CompetitorRepository,
  ) {}

  async execute(dto: CreateCompetitorDto): Promise<Competitor> {
    return await this.competitorRepository.create(dto);
  }
}