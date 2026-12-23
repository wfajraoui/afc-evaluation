import { ConflictException } from '@nestjs/common';
import { Connection, Types } from 'mongoose';
import { FighterSchema } from '../database/schemas/fighter.schema';

export async function assertUnused(
  db: Connection,
  field: 'gradeId' | 'competitorId' | 'weightCategoryId',
  id: string,
) {
  const used = await db.model(FighterSchema.name).exists({ [field]: new Types.ObjectId(id) });
  if (used) throw new ConflictException('Cette valeur est utilisée par un candidat.');
}
