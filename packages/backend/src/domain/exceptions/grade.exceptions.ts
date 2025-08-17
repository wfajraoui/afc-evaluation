import { DomainException } from "./base.exception";

export class GradeNotFoundError extends DomainException {
  readonly code = "GRADE_NOT_FOUND";
  readonly statusCode = 404;

  constructor(id: string) {
    super(`Grade with id ${id} not found`);
  }
}
