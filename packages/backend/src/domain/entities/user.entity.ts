export class User {
  role: "admin" | "coach" | "member";
  bootstrap?: boolean;
  id: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<User>) {
    Object.assign(this, partial);
  }
}
