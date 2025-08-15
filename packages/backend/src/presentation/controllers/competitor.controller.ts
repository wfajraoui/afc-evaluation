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
import { CompetitorRepository, COMPETITOR_REPOSITORY } from '@/domain/repositories/competitor.repository';
import { CreateCompetitorDto } from '@/application/dtos/create-competitor.dto';
import { UpdateCompetitorDto } from '@/application/dtos/update-competitor.dto';

@Controller('competitors')
export class CompetitorController {
  constructor(
    @Inject(COMPETITOR_REPOSITORY)
    private readonly competitorRepository: CompetitorRepository,
  ) {}

  @Post()
  async create(@Body() createCompetitorDto: CreateCompetitorDto) {
    return this.competitorRepository.create(createCompetitorDto);
  }

  @Get()
  findAll() {
    return this.competitorRepository.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.competitorRepository.findById(id);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateCompetitorDto: UpdateCompetitorDto,
  ) {
    return this.competitorRepository.update(id, updateCompetitorDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.competitorRepository.delete(id);
  }
}