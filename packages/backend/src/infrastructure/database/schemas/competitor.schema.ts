import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type CompetitorDocument = CompetitorSchema & Document;

@Schema({ timestamps: true })
export class CompetitorSchema {
  @Prop({ required: true })
  name: string;

  createdAt: Date;
  updatedAt: Date;
}

export const CompetitorSchemaFactory = SchemaFactory.createForClass(CompetitorSchema);