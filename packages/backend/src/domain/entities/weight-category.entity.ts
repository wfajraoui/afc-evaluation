export class WeightCategory {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<WeightCategory>) {
    Object.assign(this, partial);
  }
}