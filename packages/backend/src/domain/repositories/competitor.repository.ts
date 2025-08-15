import { Competitor } from '../entities/competitor.entity';
import { BaseRepository } from './base.repository';

export interface CompetitorRepository extends BaseRepository<Competitor> {}

export const COMPETITOR_REPOSITORY = Symbol('CompetitorRepository');