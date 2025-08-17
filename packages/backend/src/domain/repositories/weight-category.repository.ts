import { WeightCategory } from "@/domain/entities/weight-category.entity";
import { BaseRepository } from "./base.repository";

export interface WeightCategoryRepository
  extends BaseRepository<WeightCategory> {}

export const WEIGHT_CATEGORY_REPOSITORY = Symbol("WeightCategoryRepository");
