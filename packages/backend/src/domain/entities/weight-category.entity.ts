import { WeightCategory as IWeightCategory } from '@afc-evaluation/shared';

export class WeightCategory implements IWeightCategory {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<WeightCategory>) {
    Object.assign(this, partial);
  }
}