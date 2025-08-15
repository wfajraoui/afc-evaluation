import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type GradeDocument = GradeSchema & Document;

@Schema({ timestamps: true })
export class GradeSchema {
  @Prop({ required: true })
  name: string;

  createdAt: Date;
  updatedAt: Date;
}

export const GradeSchemaFactory = SchemaFactory.createForClass(GradeSchema);