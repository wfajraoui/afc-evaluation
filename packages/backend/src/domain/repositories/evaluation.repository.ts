import { Evaluation } from "@/domain/entities/evaluation.entity";
import { BaseRepository } from "./base.repository";

export interface EvaluationRepository extends BaseRepository<Evaluation> {
  findByFighterId(fighterId: string): Promise<Evaluation | null>;
}

export const EVALUATION_REPOSITORY = Symbol("EvaluationRepository");
