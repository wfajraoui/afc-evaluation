import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Inject,
} from '@nestjs/common';
import { CreateCompetitorDto } from '@/presentation/dtos/create-competitor.dto';
import { UpdateCompetitorDto } from '@/presentation/dtos/update-competitor.dto';
import {
  CreateCompetitorUseCase,
  GetCompetitorsUseCase,
  GetCompetitorByIdUseCase,
  UpdateCompetitorUseCase,
  DeleteCompetitorUseCase,
} from '@/application/use-cases/competitor';
import { COMPETITOR_REPOSITORY, CompetitorRepository } from '@/domain/repositories/competitor.repository';

@Controller('competitors')
export class CompetitorController {
  constructor(
    @Inject(COMPETITOR_REPOSITORY)
    private readonly competitorRepository: CompetitorRepository,
  ) {}

  @Post()
  async create(@Body() createCompetitorDto: CreateCompetitorDto) {
    const createCompetitorUseCase = new CreateCompetitorUseCase(this.competitorRepository);
    return createCompetitorUseCase.execute(createCompetitorDto);
  }

  @Get()
  findAll() {
    const getCompetitorsUseCase = new GetCompetitorsUseCase(this.competitorRepository);
    return getCompetitorsUseCase.execute();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    const getCompetitorByIdUseCase = new GetCompetitorByIdUseCase(this.competitorRepository);
    return getCompetitorByIdUseCase.execute(id);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateCompetitorDto: UpdateCompetitorDto,
  ) {
    const updateCompetitorUseCase = new UpdateCompetitorUseCase(this.competitorRepository);
    return updateCompetitorUseCase.execute(id, updateCompetitorDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    const deleteCompetitorUseCase = new DeleteCompetitorUseCase(this.competitorRepository);
    return deleteCompetitorUseCase.execute(id);
  }
}
