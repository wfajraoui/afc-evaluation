import { Grade } from "@/domain/entities/grade.entity";
import { BaseRepository } from "./base.repository";

export interface GradeRepository extends BaseRepository<Grade> {}

export const GRADE_REPOSITORY = Symbol("GradeRepository");
