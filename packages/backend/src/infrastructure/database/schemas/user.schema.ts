import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type UserDocument = UserSchema & Document;

@Schema({ timestamps: true })
export class UserSchema {
  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ enum: ["admin", "coach", "member"], default: "member" })
  role: string;

  @Prop()
  bootstrap?: boolean;

  @Prop()
  invitationHash?: string;

  @Prop()
  expiresAt?: Date;

  @Prop()
  passwordHash: string;

  createdAt: Date;
  updatedAt: Date;
}

export const UserSchemaFactory = SchemaFactory.createForClass(UserSchema);
