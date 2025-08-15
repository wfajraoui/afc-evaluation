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
import { EvaluationRepository, EVALUATION_REPOSITORY } from '@/domain/repositories/evaluation.repository';
import { CreateEvaluationDto } from '@/application/dtos/create-evaluation.dto';
import { UpdateEvaluationDto } from '@/application/dtos/update-evaluation.dto';

@Controller('evaluations')
export class EvaluationController {
  constructor(
    @Inject(EVALUATION_REPOSITORY)
    private readonly evaluationRepository: EvaluationRepository,
  ) {}

  @Post()
  create(@Body() createEvaluationDto: CreateEvaluationDto) {
    return this.evaluationRepository.create(createEvaluationDto);
  }

  @Get()
  findAll() {
    return this.evaluationRepository.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.evaluationRepository.findById(id);
  }

  @Get('fighter/:fighterId')
  findByFighter(@Param('fighterId') fighterId: string) {
    return this.evaluationRepository.findByFighterId(fighterId);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateEvaluationDto: UpdateEvaluationDto) {
    return this.evaluationRepository.update(id, updateEvaluationDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.evaluationRepository.delete(id);
  }
}