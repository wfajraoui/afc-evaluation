import { Gender } from "@/domain/entities/fighter.entity";

export interface UpdateFighterCommand {
  firstName?: string;
  lastName?: string;
  birthDate?: Date;
  photoUrl?: string;
  gender?: Gender;
  palmares?: string;
  gradeId?: string;
  competitorId?: string;
  weightCategoryId?: string;
  documentsUpToDate?: boolean;
}