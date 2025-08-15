import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { CreateEvaluationDto } from '@/application/dtos/create-evaluation.dto';
import { UpdateEvaluationDto } from '@/application/dtos/update-evaluation.dto';
import {
  CreateEvaluationUseCase,
  GetEvaluationsUseCase,
  GetEvaluationByIdUseCase,
  GetEvaluationsByFighterUseCase,
  UpdateEvaluationUseCase,
  DeleteEvaluationUseCase,
} from '@/application/use-cases/evaluation';

@Controller('evaluations')
export class EvaluationController {
  constructor(
    private readonly createEvaluationUseCase: CreateEvaluationUseCase,
    private readonly getEvaluationsUseCase: GetEvaluationsUseCase,
    private readonly getEvaluationByIdUseCase: GetEvaluationByIdUseCase,
    private readonly getEvaluationsByFighterUseCase: GetEvaluationsByFighterUseCase,
    private readonly updateEvaluationUseCase: UpdateEvaluationUseCase,
    private readonly deleteEvaluationUseCase: DeleteEvaluationUseCase,
  ) {}

  @Post()
  create(@Body() createEvaluationDto: CreateEvaluationDto) {
    return this.createEvaluationUseCase.execute(createEvaluationDto);
  }

  @Get()
  findAll() {
    return this.getEvaluationsUseCase.execute();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.getEvaluationByIdUseCase.execute(id);
  }

  @Get('fighter/:fighterId')
  findByFighter(@Param('fighterId') fighterId: string) {
    return this.getEvaluationsByFighterUseCase.execute(fighterId);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateEvaluationDto: UpdateEvaluationDto) {
    return this.updateEvaluationUseCase.execute(id, updateEvaluationDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.deleteEvaluationUseCase.execute(id);
  }
}