import { Fighter } from "@/domain/entities/fighter.entity";
import { BaseRepository } from "./base.repository";

export interface FighterRepository extends BaseRepository<Fighter> {
  findWithPopulatedFields(): Promise<Fighter[]>;
  findByIdWithPopulatedFields(id: string): Promise<Fighter | null>;
  search(keyword: string): Promise<Fighter[]>;
}

export const FIGHTER_REPOSITORY = Symbol("FighterRepository");
