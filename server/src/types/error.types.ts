export class AppError extends Error {
    statusCode: number;
    errors?: any;
  
    constructor(message: string, statusCode = 500, errors?: any) {
      super(message);
      this.name = this.constructor.name;
      this.statusCode = statusCode;
      this.errors = errors;
      Error.captureStackTrace(this, this.constructor);
    }
  }
  
  export class BadRequest extends AppError {
    constructor(message = 'Bad request.', errors?: any) {
      super(message, 400, errors);
    }
  }
  
  export class NotFound extends AppError {
    constructor(message = 'Not found.') {
      super(message, 404);
    }
  }
  
  export class Forbidden extends AppError {
    constructor(message = 'Access forbidden.') {
      super(message, 403);
    }
  }
  
  export class TooManyRequests extends AppError {
    constructor(message = 'Too many requests.') {
      super(message, 429);
    }
  }
  
  export class RequestTimeout extends AppError {
    constructor(message = 'Request timeout.') {
      super(message, 408);
    }
  }
  
  export class InternalServerError extends AppError {
    constructor(message = 'An unexpected error occurred.') {
      super(message, 500);
    }
  }
  