import { Competitor as ICompetitor } from '@afc-evaluation/shared';

export class Competitor implements ICompetitor {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<Competitor>) {
    Object.assign(this, partial);
  }
}