export class Grade {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<Grade>) {
    Object.assign(this, partial);
  }
}