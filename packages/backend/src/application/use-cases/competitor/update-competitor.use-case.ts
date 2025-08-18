import { CompetitorRepository } from '@/domain/repositories/competitor.repository';
import { Competitor } from '@/domain/entities/competitor.entity';
import { UpdateCompetitorCommand } from '@/application/commands/competitor';
import { CompetitorNotFoundError } from '@/domain/exceptions/competitor.exceptions';

export class UpdateCompetitorUseCase {
  constructor(
    private readonly competitorRepository: CompetitorRepository,
  ) {}

  async execute(id: string, command: UpdateCompetitorCommand): Promise<Competitor> {
    const existingCompetitor = await this.competitorRepository.findById(id);
    
    if (!existingCompetitor) {
      throw new CompetitorNotFoundError(id);
    }

    const updatedCompetitor = new Competitor({
      ...existingCompetitor,
      name: command.name ?? existingCompetitor.name,
    });

    return await this.competitorRepository.save(updatedCompetitor);
  }
}