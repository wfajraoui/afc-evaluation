import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { UserRepository } from "@/domain/repositories/user.repository";
import { User } from "@/domain/entities/user.entity";
import { UserDocument, UserSchema } from "../database/schemas/user.schema";

@Injectable()
export class MongooseUserRepository implements UserRepository {
  constructor(
    @InjectModel(UserSchema.name)
    private readonly userModel: Model<UserDocument>,
  ) {}

  async findAll(): Promise<User[]> {
    const users = await this.userModel.find().exec();
    return users.map((user) => this.toEntity(user));
  }

  async findById(id: string): Promise<User | null> {
    const user = await this.userModel.findById(id).exec();
    return user ? this.toEntity(user) : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await this.userModel.findOne({ email }).exec();
    return user ? this.toEntity(user) : null;
  }

  async save(entity: User): Promise<User> {
    if (entity.id) {
      const updated = await this.userModel
        .findByIdAndUpdate(
          entity.id,
          {
            email: entity.email,
            passwordHash: entity.passwordHash,
          },
          { new: true },
        )
        .exec();

      if (!updated) {
        throw new Error(`Failed to update user with id ${entity.id}`);
      }

      return this.toEntity(updated);
    }

    const created = new this.userModel({
      email: entity.email,
      passwordHash: entity.passwordHash,
    });
    const saved = await created.save();
    return this.toEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.userModel.findByIdAndDelete(id).exec();
    return !!result;
  }

  private toEntity(doc: UserDocument): User {
    return new User({
      id: doc._id.toString(),
      email: doc.email,
      bootstrap: doc.bootstrap,
      role: doc.role as User["role"],
      passwordHash: doc.passwordHash,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }
}
