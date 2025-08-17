export abstract class DomainException extends Error {
  abstract readonly code: string;
  abstract readonly statusCode: number;

  protected constructor(
    message: string,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}
