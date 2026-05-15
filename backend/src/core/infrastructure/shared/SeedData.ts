import {
  User,
  Restaurant,
  MenuItem,
  Order,
  Review,
} from "../../domain/entities";

export const SEED_USERS: User[] = [
  {
    id: "1",
    email: "jean.dupont@client.ecoeats.fr",
    phone: "+33611223344",
    role: "customer",
    isActive: true,
  },
  {
    id: "2",
    email: "marie.dubois@client.ecoeats.fr",
    phone: "+33622334455",
    role: "customer",
    isActive: true,
  },
  {
    id: "3",
    email: "contact@gastronomie-bio.fr",
    phone: "+33123456789",
    role: "restaurant_admin",
    isActive: true,
  },
  {
    id: "4",
    email: "direction@sushi-zen.fr",
    phone: "+33198765432",
    role: "restaurant_admin",
    isActive: true,
  },
  {
    id: "5",
    email: "luc.martin@livreur.ecoeats.fr",
    phone: "+33655443322",
    role: "courier",
    isActive: true,
    courierLevel: "expert",
  },
  {
    id: "6",
    email: "sarah.laine@livreur.ecoeats.fr",
    phone: "+33699887766",
    role: "courier",
    isActive: true,
    courierLevel: "standard",
  },
  {
    id: "7",
    email: "admin@ecoeats.fr",
    phone: "+33600000000",
    role: "admin",
    isActive: true,
  },
  {
    id: "8",
    email: "staff@ecoeats.fr",
    phone: "+33611111111",
    role: "staff",
    isActive: true,
  },
  {
    id: "9",
    email: "expert.delivery@ecoeats.fr",
    phone: "+33688888888",
    role: "courier",
    isActive: true,
    courierLevel: "expert",
  },
];

export const SEED_RESTAURANTS: Restaurant[] = [
  {
    id: "1",
    userId: "3",
    name: "Le Manoir du Burger Bio",
    cuisineType: "Gourmet Burger",
    status: "active",
    imageUrl: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800",
    rating: 4.9,
    preparationTimeAvgMin: 18,
    description:
      "Une fusion entre la tradition française et le concept du burger gourmet, utilisant uniquement des produits certifiés AB.",
  },
  {
    id: "2",
    userId: "3",
    name: "Trattoria Positano",
    cuisineType: "Italien",
    status: "active",
    imageUrl:
      "https://images.unsplash.com/photo-1537734796389-e1fc293cf856?w=800",
    rating: 4.6,
    preparationTimeAvgMin: 22,
    description:
      "Le goût authentique de la côte amalfitaine. Pâtes fraîches et pizzas au feu de bois.",
  },
  {
    id: "3",
    userId: "4",
    name: "Sushi Zen Tradition",
    cuisineType: "Japonais",
    status: "active",
    imageUrl:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800",
    rating: 4.9,
    preparationTimeAvgMin: 25,
    description:
      "L'art du sushi maîtrisé par nos chefs formés à Tokyo. Poissons sauvages et riz premium.",
  },
  {
    id: "4",
    userId: "4",
    name: "Oasis Green & Healthy",
    cuisineType: "Healthy",
    status: "active",
    imageUrl:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
    rating: 4.7,
    preparationTimeAvgMin: 12,
    description:
      "Bols nutritifs et jus pressés à froid pour une énergie durable toute la journée.",
  },
];

export const SEED_DISHES: MenuItem[] = [
  // Restaurant 1: Le Manoir du Burger
  {
    id: "1",
    categoryId: "1",
    restaurantId: "1",
    name: "Le Royal Truffé",
    description:
      "Bœuf de race, crème de truffe noire d'été, tomme de montagne et roquette.",
    price: 19.5,
    isAvailable: true,
    stock: 12,
    imageUrl:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
  },
  {
    id: "2",
    categoryId: "1",
    restaurantId: "1",
    name: "Le Veggie Chic",
    description:
      "Palet de quinoa aux herbes, chèvre frais, miel de fleurs et noix concassées.",
    price: 17.0,
    isAvailable: true,
    stock: 15,
    imageUrl: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400",
  },
  {
    id: "3",
    categoryId: "2",
    restaurantId: "1",
    name: "Frites Maison au Sel de Guérande",
    description: "Pommes de terre Agria, double cuisson à la graisse de bœuf.",
    price: 6.5,
    isAvailable: true,
    stock: 40,
    imageUrl:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400",
  },

  // Restaurant 2: Trattoria Positano
  {
    id: "4",
    categoryId: "3",
    restaurantId: "2",
    name: "Pizza Tartufata",
    description:
      "Base crème, mozzarella di bufala, brisures de truffe et huile d'olive extra vierge.",
    price: 18.5,
    isAvailable: true,
    stock: 20,
    imageUrl:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
  },
  {
    id: "5",
    categoryId: "3",
    restaurantId: "2",
    name: "Penne All'Arrabbiata",
    description: "Sauce tomate pimentée, ail rôti et basilic frais du jardin.",
    price: 15.0,
    isAvailable: true,
    stock: 25,
    imageUrl: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400",
  },

  // Restaurant 3: Sushi Zen
  {
    id: "6",
    categoryId: "4",
    restaurantId: "3",
    name: "Plateau Signature 18pcs",
    description:
      "Sélection du chef : Nigiri Saumon, California Rolls Avocat et Sashimi Thon Rouge.",
    price: 32.0,
    isAvailable: true,
    stock: 10,
    imageUrl:
      "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400",
  },
  {
    id: "7",
    categoryId: "4",
    restaurantId: "3",
    name: "Gyoza Poulet-Gingembre",
    description:
      "Raviolis japonais grillés à la plaque, servis avec sauce soja aux agrumes.",
    price: 9.5,
    isAvailable: true,
    stock: 30,
    imageUrl: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=400",
  },

  // Restaurant 4: Oasis Healthy
  {
    id: "8",
    categoryId: "5",
    restaurantId: "4",
    name: "Buddha Bowl Détox",
    description:
      "Quinoa, houmous de betterave, kale croquant, grenade et graines de courge.",
    price: 15.5,
    isAvailable: true,
    stock: 20,
    imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400",
  },
  {
    id: "9",
    categoryId: "5",
    restaurantId: "4",
    name: "Smoothie Baies Sauvages",
    description:
      "Mélange de myrtilles, framboises, lait d'amande et une touche de sirop d'agave.",
    price: 7.5,
    isAvailable: true,
    stock: 50,
    imageUrl: "https://images.unsplash.com/photo-1553531384-cc64ac80f931?w=400",
  },
];

export const SEED_ORDERS: Order[] = [
  {
    id: "1",
    customerId: "1",
    customerName: "Jean Dupont",
    restaurantId: "1",
    restaurantName: "Le Manoir du Burger Bio",
    restaurantAddress: "15 Rue de la Paix, Paris",
    deliveryAddress: "42 Avenue des Champs-Élysées, Paris",
    deliveryAddressId: "1",
    subtotal: 26.0,
    deliveryFee: 2.5,
    serviceFee: 1.5,
    totalAmount: 30.0,
    status: "delivered",
    placedAt: new Date(Date.now() - 3600000),
    serialNumber: "ORD-ECO-001",
  },
  {
    id: "2",
    customerId: "2",
    customerName: "Marie Dubois",
    restaurantId: "2",
    restaurantName: "Trattoria Positano",
    restaurantAddress: "8 Rue d'Italie, Paris",
    deliveryAddress: "10 Rue de la Pompe, Paris",
    deliveryAddressId: "2",
    subtotal: 18.5,
    deliveryFee: 3.5,
    serviceFee: 1.5,
    totalAmount: 23.5,
    status: "ready",
    placedAt: new Date(Date.now() - 1800000),
    serialNumber: "ORD-ECO-002",
  },
  {
    id: "3",
    customerId: "1",
    customerName: "Jean Dupont",
    restaurantId: "3",
    restaurantName: "Sushi Zen Tradition",
    restaurantAddress: "22 Boulevard Haussmann, Paris",
    deliveryAddress: "42 Avenue des Champs-Élysées, Paris",
    deliveryAddressId: "1",
    subtotal: 32.0,
    deliveryFee: 2.5,
    serviceFee: 2.0,
    totalAmount: 36.5,
    status: "picked_up",
    placedAt: new Date(Date.now() - 900000),
    serialNumber: "ORD-ECO-003",
  },
];

export const SEED_REVIEWS: Review[] = [
  {
    id: "1",
    orderId: "1",
    restaurantId: "1",
    rating: 5,
    comment: "Le burger à la truffe est une pure merveille. Livraison rapide !",
    createdAt: new Date(),
  },
  {
    id: "2",
    orderId: "2",
    restaurantId: "2",
    rating: 4,
    comment: "Pizzas excellentes, la pâte est très fine comme en Italie.",
    createdAt: new Date(),
  },
];
