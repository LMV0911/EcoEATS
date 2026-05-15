"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SaveReviewUseCase = void 0;
const result_1 = require("../../domain/result");
class SaveReviewUseCase {
    constructor(repository) {
        this.repository = repository;
        this.MIN_RATING = 1;
        this.MAX_RATING = 5;
    }
    async execute(request) {
        const { orderId, restaurantId, rating, comment } = request;
        if (rating < this.MIN_RATING || rating > this.MAX_RATING) {
            return (0, result_1.fail)(`Rating must be between ${this.MIN_RATING} and ${this.MAX_RATING}`);
        }
        try {
            await this.repository.saveReview(orderId, restaurantId, rating, comment);
            return (0, result_1.ok)({ message: 'Review saved' });
        }
        catch (error) {
            console.error('Error saving review:', error);
            return (0, result_1.fail)('Failed to save review');
        }
    }
}
exports.SaveReviewUseCase = SaveReviewUseCase;
