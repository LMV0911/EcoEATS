import { IRepository } from '../ports';
import { Result, ok, fail } from '../../domain/result';
import { Restaurant } from '../../domain/entities';

export class GetRestaurantDetailsUseCase {
    constructor(private readonly repository: IRepository) {}

    async execute(idOrSlug: string): Promise<Result<Restaurant, string>> {
        const restaurants = await this.repository.getRestaurants();
        
        // Find by ID or Slugified Name
        const restaurant = restaurants.find(r => 
            r.id === idOrSlug || 
            this.toSlug(r.name) === idOrSlug.toLowerCase()
        );

        if (!restaurant) {
            return fail('Restaurant non trouvé');
        }

        return ok(restaurant);
    }

    private toSlug(name: string): string {
        return name.toLowerCase().replace(/ /g, '-');
    }
}
