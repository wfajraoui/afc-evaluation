import { BaseRepository } from "./base.repository";
import { User } from "../entities/user.entity";

export const USER_REPOSITORY = "USER_REPOSITORY";

export interface UserRepository extends BaseRepository<User> {
  findByEmail(email: string): Promise<User | null>;
}
