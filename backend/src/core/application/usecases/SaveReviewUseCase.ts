import { IRepository } from '../ports';
import { Result, ok, fail } from '../../domain/result';

export interface SaveReviewRequest {
    orderId: string;
    restaurantId: string;
    rating: number;
    comment?: string;
}

export class SaveReviewUseCase {
    private readonly MIN_RATING = 1;
    private readonly MAX_RATING = 5;

    constructor(private readonly repository: IRepository) {}

    async execute(request: SaveReviewRequest): Promise<Result<{ message: string }, string>> {
        const { orderId, restaurantId, rating, comment } = request;

        if (rating < this.MIN_RATING || rating > this.MAX_RATING) {
            return fail(`Rating must be between ${this.MIN_RATING} and ${this.MAX_RATING}`);
        }

        try {
            await this.repository.saveReview(orderId, restaurantId, rating, comment);
            return ok({ message: 'Review saved' });
        } catch (error) {
            console.error('Error saving review:', error);
            return fail('Failed to save review');
        }
    }
}
