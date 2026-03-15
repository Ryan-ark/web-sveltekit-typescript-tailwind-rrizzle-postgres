export class AppError extends Error {
	constructor(
		message: string,
		public readonly code:
			| 'NOT_FOUND'
			| 'VALIDATION'
			| 'CONFLICT'
			| 'DATABASE'
			| 'UNKNOWN',
		public readonly status: number,
		public readonly details?: Record<string, unknown>
	) {
		super(message);
		this.name = 'AppError';
	}
}

export class NotFoundError extends AppError {
	constructor(message: string, details?: Record<string, unknown>) {
		super(message, 'NOT_FOUND', 404, details);
	}
}

export class ValidationError extends AppError {
	constructor(message: string, details?: Record<string, unknown>) {
		super(message, 'VALIDATION', 400, details);
	}
}
