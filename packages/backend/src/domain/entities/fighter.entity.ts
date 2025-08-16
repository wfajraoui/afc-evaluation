import { Fighter as IFighter, Gender } from '@afc-evaluation/shared';

export { Gender };

export class Fighter implements IFighter {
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
  grade: IFighter['grade'];
  competitor: IFighter['competitor'];
  weightCategory: IFighter['weightCategory'];

  constructor(partial: Partial<Fighter>) {
    Object.assign(this, partial);
  }
}