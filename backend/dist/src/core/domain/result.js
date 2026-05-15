"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fail = exports.ok = exports.Failure = exports.Success = void 0;
class Success {
    constructor(value) {
        this.value = value;
        this.isSuccess = true;
        this.isFailure = false;
    }
    static create(value) {
        return new Success(value);
    }
}
exports.Success = Success;
class Failure {
    constructor(error) {
        this.error = error;
        this.isSuccess = false;
        this.isFailure = true;
    }
    static create(error) {
        return new Failure(error);
    }
}
exports.Failure = Failure;
const ok = (value) => Success.create(value);
exports.ok = ok;
const fail = (error) => Failure.create(error);
exports.fail = fail;
