import { Fighter } from "@/domain/entities/fighter.entity";
import { BaseRepository } from "./base.repository";
import { PaginationOptions, PaginatedResult } from "@afc-evaluation/shared";

export interface FighterRepository extends BaseRepository<Fighter> {
  findWithPopulatedFields(): Promise<Fighter[]>;
  findByIdWithPopulatedFields(id: string): Promise<Fighter | null>;
  searchPaginated(
    options: PaginationOptions,
    keyword?: string,
  ): Promise<PaginatedResult<Fighter>>;
}

export const FIGHTER_REPOSITORY = Symbol("FighterRepository");
