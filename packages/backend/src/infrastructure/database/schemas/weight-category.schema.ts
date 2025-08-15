import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type WeightCategoryDocument = WeightCategorySchema & Document;

@Schema({ timestamps: true })
export class WeightCategorySchema {
  @Prop({ required: true })
  name: string;

  createdAt: Date;
  updatedAt: Date;
}

export const WeightCategorySchemaFactory = SchemaFactory.createForClass(WeightCategorySchema);