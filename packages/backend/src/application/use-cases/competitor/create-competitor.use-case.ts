import { CompetitorRepository } from '@/domain/repositories/competitor.repository';
import { Competitor } from '@/domain/entities/competitor.entity';
import { CreateCompetitorCommand } from '@/application/commands/competitor';

export class CreateCompetitorUseCase {
  constructor(
    private readonly competitorRepository: CompetitorRepository,
  ) {}

  async execute(command: CreateCompetitorCommand): Promise<Competitor> {
    const competitor = new Competitor({
      name: command.name,
    });
    return await this.competitorRepository.save(competitor);
  }
}