import { Grade } from './grade.entity';
import { Competitor } from './competitor.entity';
import { WeightCategory } from './weight-category.entity';

export enum Gender {
  MALE = 'masculin',
  FEMALE = 'féminin',
}

export class Fighter {
  id: string;
  firstName: string;
  lastName: string;
  birthDate: Date;
  photoUrl?: string;
  gender: Gender;
  palmares?: string;
  documentsUpToDate: boolean;
  createdAt: Date;
  updatedAt: Date;
  grade: Grade;
  competitor: Competitor;
  weightCategory: WeightCategory;

  constructor(partial: Partial<Fighter>) {
    Object.assign(this, partial);
  }
}