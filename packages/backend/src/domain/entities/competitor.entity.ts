export class Competitor {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<Competitor>) {
    Object.assign(this, partial);
  }
}