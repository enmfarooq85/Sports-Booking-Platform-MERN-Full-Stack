export default class ApiError extends Error {
  constructor({ message = "Operation Failed!", statusCode = 500 }) {
    super(message);
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}
