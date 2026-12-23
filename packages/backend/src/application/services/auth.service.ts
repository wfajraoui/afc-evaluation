import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from "bcryptjs";
import { Inject } from "@nestjs/common";
import {
  USER_REPOSITORY,
  UserRepository,
} from "@/domain/repositories/user.repository";
import { ForbiddenException } from "@nestjs/common";
import { createHash, randomBytes } from "node:crypto";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { UserSchema } from "@/infrastructure/database/schemas/user.schema";
import { User } from "@/domain/entities/user.entity";

@Injectable()
export class AuthService {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly usersRepository: UserRepository,
    @InjectModel(UserSchema.name) private readonly accounts: Model<UserSchema>,
    private readonly jwtService: JwtService,
  ) {}

  async profile(id: string) {
    const user = await this.usersRepository.findById(id);
    if (!user?.passwordHash) throw new UnauthorizedException();
    return { userId: id, email: user.email, role: user.role };
  }

  async invite(id: string, email: string, role: "member" | "coach") {
    const actor = await this.profile(id);
    if (
      actor.role !== "admin" &&
      !(actor.role === "coach" && role === "member")
    ) {
      throw new ForbiddenException();
    }
    const token = randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + 48 * 3600000);
    try {
      // Only replace pending invites at the same privilege level.
      await this.accounts.updateOne(
        {
          email: email.trim().toLowerCase(),
          role,
          passwordHash: { $exists: false },
        },
        { $set: { role, invitationHash: this.digest(token), expiresAt } },
        { upsert: true },
      );
    } catch (error) {
      if (error.code === 11000)
        throw new ConflictException("Compte ou invitation déjà existant.");
      throw error;
    }
    return { token, expiresAt };
  }

  private digest(token: string) {
    return createHash("sha256").update(token).digest("hex");
  }

  async register(email: string, password: string, token: string) {
    const filter = {
      email: email.trim().toLowerCase(),
      invitationHash: this.digest(token),
      passwordHash: { $exists: false },
    };
    const invalid = new ForbiddenException(
      "Invitation invalide ou expirée. Vérifiez votre adresse e-mail.",
    );
    if (
      !(await this.accounts.exists({
        ...filter,
        expiresAt: { $gt: new Date() },
      }))
    )
      throw invalid;
    const passwordHash = await bcrypt.hash(password, 10);
    const saved = await this.accounts.findOneAndUpdate(
      { ...filter, expiresAt: { $gt: new Date() } },
      { $set: { passwordHash }, $unset: { invitationHash: 1, expiresAt: 1 } },
      { new: true },
    );
    if (!saved) throw invalid;
    return this.buildAuthResponse(
      new User({
        id: saved.id,
        email: saved.email,
        createdAt: saved.createdAt,
        updatedAt: saved.updatedAt,
      }),
    );
  }

  async login(email: string, password: string) {
    const user = await this.usersRepository.findByEmail(email);
    if (!user?.passwordHash) {
      throw new UnauthorizedException("Invalid credentials");
    }

    const passwordMatches = await bcrypt.compare(password, user.passwordHash);
    if (!passwordMatches) {
      throw new UnauthorizedException("Invalid credentials");
    }

    return this.buildAuthResponse(user);
  }

  private buildAuthResponse(user: User) {
    const payload = { sub: user.id, email: user.email };
    const accessToken = this.jwtService.sign(payload);
    return {
      accessToken,
      user: {
        id: user.id,
        email: user.email,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    };
  }
}
