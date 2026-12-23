import { SetMetadata } from "@nestjs/common";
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
import { CreateEvaluationDto } from '@/presentation/dtos/create-evaluation.dto';
import { UpdateEvaluationDto } from '@/presentation/dtos/update-evaluation.dto';
import {
  EVALUATION_REPOSITORY,
  EvaluationRepository,
} from '@/domain/repositories/evaluation.repository';
import {
  CreateEvaluationUseCase,
  GetEvaluationsUseCase,
  GetEvaluationByIdUseCase,
  GetEvaluationsByFighterUseCase,
  UpdateEvaluationUseCase,
  DeleteEvaluationUseCase,
} from '@/application/use-cases/evaluation';

@SetMetadata("afc:write", "coach")
@Controller('evaluations')
export class EvaluationController {
  constructor(
    @Inject(EVALUATION_REPOSITORY)
    private readonly evaluationRepository: EvaluationRepository,
  ) {}

  @Post()
  async create(@Body() createEvaluationDto: CreateEvaluationDto) {
    const createEvaluationUseCase = new CreateEvaluationUseCase(
      this.evaluationRepository,
    );
    return createEvaluationUseCase.execute(createEvaluationDto);
  }

  @Get()
  async findAll() {
    const getEvaluationsUseCase = new GetEvaluationsUseCase(
      this.evaluationRepository,
    );
    return getEvaluationsUseCase.execute();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const getEvaluationByIdUseCase = new GetEvaluationByIdUseCase(
      this.evaluationRepository,
    );
    return getEvaluationByIdUseCase.execute(id);
  }

  @Get('fighter/:fighterId')
  async findByFighter(@Param('fighterId') fighterId: string) {
    const getEvaluationsByFighterUseCase = new GetEvaluationsByFighterUseCase(
      this.evaluationRepository,
    );
    return getEvaluationsByFighterUseCase.execute(fighterId);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateEvaluationDto: UpdateEvaluationDto) {
    const updateEvaluationUseCase = new UpdateEvaluationUseCase(
      this.evaluationRepository,
    );
    return updateEvaluationUseCase.execute(id, updateEvaluationDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const deleteEvaluationUseCase = new DeleteEvaluationUseCase(
      this.evaluationRepository,
    );
    return deleteEvaluationUseCase.execute(id);
  }
}
