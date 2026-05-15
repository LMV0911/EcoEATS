import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, MapPin, Clock, Info } from 'lucide-react';
import { calculateDeliveryFee, formatPrice } from '@/core/domain/logic';

interface Restaurant {
    id: string;
    name: string;
    cuisineType?: string;
    imageUrl?: string;
    rating?: number;
    preparationTimeAvgMin?: number;
    addressString?: string;
}

interface RestaurantHeaderProps {
    restaurant: Restaurant;
}

export const RestaurantHeader: React.FC<RestaurantHeaderProps> = ({ restaurant }) => {
    return (
        <div className="h-64 relative overflow-hidden">
            <Image 
                src={restaurant.imageUrl || "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=1200&auto=format"} 
                fill
                sizes="100vw"
                priority
                className="object-cover opacity-50"
                alt={`${restaurant.name} cover`}
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#050505] to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-6 pb-8">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col md:flex-row justify-between items-end gap-6"
                >
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <span className="bg-emerald-500 text-black text-[10px] font-black px-2 py-1 rounded-md uppercase">Top Rated</span>
                            <div className="flex items-center gap-1 text-yellow-400 font-bold">
                                <Star size={16} fill="currentColor" /> {restaurant.rating || '4.5'}
                            </div>
                        </div>
                        <h1 className="text-5xl font-black text-white tracking-tighter mb-2">{restaurant.name}</h1>
                        <div className="flex flex-wrap gap-4 text-white/60 text-sm">
                            <div className="flex items-center gap-1">
                                <MapPin size={14} /> {restaurant.addressString || '12 rue de la Gastronomie, Paris'}
                            </div>
                            <div className="flex items-center gap-1">
                                <Clock size={14} /> {restaurant.preparationTimeAvgMin || 20} min
                            </div>
                            <div className="flex items-center gap-1">
                                <Info size={14} /> Frais de livraison {formatPrice(calculateDeliveryFee(0))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};
