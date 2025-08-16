import { Grade as IGrade } from '@afc-evaluation/shared';

export class Grade implements IGrade {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<Grade>) {
    Object.assign(this, partial);
  }
}