import { DomainException } from "./base.exception";

export class CompetitorNotFoundError extends DomainException {
  readonly code = "COMPETITOR_NOT_FOUND";
  readonly statusCode = 404;

  constructor(id: string) {
    super(`Competitor with id ${id} not found`);
  }
}

export class CompetitorCreationFailedError extends DomainException {
  readonly code = "COMPETITOR_CREATION_FAILED";
  readonly statusCode = 500;

  constructor(reason?: string) {
    super(`Failed to create competitor${reason ? `: ${reason}` : ""}`);
  }
}