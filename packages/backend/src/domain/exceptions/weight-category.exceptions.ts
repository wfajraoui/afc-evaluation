import { DomainException } from "./base.exception";

export class WeightCategoryNotFoundError extends DomainException {
  readonly code = "WEIGHT_CATEGORY_NOT_FOUND";
  readonly statusCode = 404;

  constructor(id: string) {
    super(`Weight category with id ${id} not found`);
  }
}
