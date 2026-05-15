"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetRestaurantDetailsUseCase = void 0;
const result_1 = require("../../domain/result");
class GetRestaurantDetailsUseCase {
    constructor(repository) {
        this.repository = repository;
    }
    async execute(idOrSlug) {
        const restaurants = await this.repository.getRestaurants();
        // Find by ID or Slugified Name
        const restaurant = restaurants.find(r => r.id === idOrSlug ||
            this.toSlug(r.name) === idOrSlug.toLowerCase());
        if (!restaurant) {
            return (0, result_1.fail)('Restaurant non trouvé');
        }
        return (0, result_1.ok)(restaurant);
    }
    toSlug(name) {
        return name.toLowerCase().replace(/ /g, '-');
    }
}
exports.GetRestaurantDetailsUseCase = GetRestaurantDetailsUseCase;
