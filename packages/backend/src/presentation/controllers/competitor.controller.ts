import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { CreateCompetitorDto } from '@/application/dtos/create-competitor.dto';
import { UpdateCompetitorDto } from '@/application/dtos/update-competitor.dto';
import {
  CreateCompetitorUseCase,
  GetCompetitorsUseCase,
  GetCompetitorByIdUseCase,
  UpdateCompetitorUseCase,
  DeleteCompetitorUseCase,
} from '@/application/use-cases/competitor';

@Controller('competitors')
export class CompetitorController {
  constructor(
    private readonly createCompetitorUseCase: CreateCompetitorUseCase,
    private readonly getCompetitorsUseCase: GetCompetitorsUseCase,
    private readonly getCompetitorByIdUseCase: GetCompetitorByIdUseCase,
    private readonly updateCompetitorUseCase: UpdateCompetitorUseCase,
    private readonly deleteCompetitorUseCase: DeleteCompetitorUseCase,
  ) {}

  @Post()
  async create(@Body() createCompetitorDto: CreateCompetitorDto) {
    return this.createCompetitorUseCase.execute(createCompetitorDto);
  }

  @Get()
  findAll() {
    return this.getCompetitorsUseCase.execute();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.getCompetitorByIdUseCase.execute(id);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateCompetitorDto: UpdateCompetitorDto,
  ) {
    return this.updateCompetitorUseCase.execute(id, updateCompetitorDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.deleteCompetitorUseCase.execute(id);
  }
}