import { DomainException } from "./base.exception";

export class FighterNotFoundError extends DomainException {
  readonly code = "FIGHTER_NOT_FOUND";
  readonly statusCode = 404;

  constructor(id: string) {
    super(`Fighter with id ${id} not found`);
  }
}

export class FighterCreationFailedError extends DomainException {
  readonly code = "FIGHTER_CREATION_FAILED";
  readonly statusCode = 500;

  constructor(reason?: string) {
    super(`Failed to create fighter${reason ? `: ${reason}` : ""}`);
  }
}

export class FighterUpdateFailedError extends DomainException {
  readonly code = "FIGHTER_UPDATE_FAILED";
  readonly statusCode = 500;

  constructor(id: string, reason?: string) {
    super(`Failed to update fighter with id ${id}${reason ? `: ${reason}` : ""}`);
  }
}
