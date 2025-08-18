import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import { Gender } from "@/domain/entities/fighter.entity";

export type FighterDocument = FighterSchema & Document;

@Schema({ timestamps: true })
export class FighterSchema {
  @Prop({ required: true })
  firstName: string;

  @Prop({ required: true })
  lastName: string;

  @Prop({ required: true, type: Date })
  birthDate: Date;

  @Prop()
  photoUrl?: string;

  @Prop({ required: true, enum: Gender })
  gender: Gender;

  @Prop()
  palmares?: string;

  @Prop({ required: true, type: Types.ObjectId, ref: "GradeSchema" })
  gradeId: Types.ObjectId;

  @Prop({ required: true, type: Types.ObjectId, ref: "CompetitorSchema" })
  competitorId: Types.ObjectId;

  @Prop({ required: true, type: Types.ObjectId, ref: "WeightCategorySchema" })
  weightCategoryId: Types.ObjectId;

  @Prop({ required: true, default: false })
  documentsUpToDate: boolean;

  createdAt?: Date;
  updatedAt?: Date;
}

export const FighterSchemaFactory = SchemaFactory.createForClass(FighterSchema);
