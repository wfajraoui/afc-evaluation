import { DomainException } from "./base.exception";

export class EvaluationNotFoundError extends DomainException {
  readonly code = "EVALUATION_NOT_FOUND";
  readonly statusCode = 404;

  constructor(id: string) {
    super(`Evaluation with id ${id} not found`);
  }
}

export class EvaluationCreationFailedError extends DomainException {
  readonly code = "EVALUATION_CREATION_FAILED";
  readonly statusCode = 500;

  constructor(reason?: string) {
    super(`Failed to create evaluation${reason ? `: ${reason}` : ""}`);
  }
}