export type Result<T, E> = Success<T, E> | Failure<T, E>;

export class Success<T, E> {
    readonly isSuccess = true;
    readonly isFailure = false;

    constructor(readonly value: T) {}

    static create<T, E>(value: T): Result<T, E> {
        return new Success(value);
    }
}

export class Failure<T, E> {
    readonly isSuccess = false;
    readonly isFailure = true;

    constructor(readonly error: E) {}

    static create<T, E>(error: E): Result<T, E> {
        return new Failure(error);
    }
}

export const ok = <T, E>(value: T): Result<T, E> => Success.create(value);
export const fail = <T, E>(error: E): Result<T, E> => Failure.create(error);
