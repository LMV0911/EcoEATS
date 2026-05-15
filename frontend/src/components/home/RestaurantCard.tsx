import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, Clock } from 'lucide-react';
import Link from 'next/link';
import { formatPrice, calculateDeliveryFee } from '@/core/domain/logic';

interface Restaurant {
    id: string;
    name: string;
    cuisineType?: string;
    status: string;
    imageUrl?: string;
    rating?: number;
    preparationTimeAvgMin?: number;
}

interface RestaurantCardProps {
    restaurant: Restaurant;
    index: number;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant, index }) => {
    const slug = restaurant.name.toLowerCase().replace(/ /g, '-');
    
    return (
        <Link href={`/restaurants/${slug}`}>
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white/5 border border-white/10 rounded-4xl overflow-hidden group shadow-2xl h-full flex flex-col"
            >
                <div className="h-56 overflow-hidden relative">
                    <Image 
                        src={restaurant.imageUrl || 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500&auto=format'} 
                        alt={restaurant.name} 
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover group-hover:scale-110 transition-transform duration-700" 
                    />
                    <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                        <Star size={12} className="text-yellow-400 fill-yellow-400" /> {restaurant.rating || '4.5'}
                    </div>
                    {restaurant.status !== 'active' && (
                        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center">
                            <span className="bg-red-500 text-white px-6 py-2 rounded-full font-black tracking-widest text-sm uppercase">
                                Fermé
                            </span>
                        </div>
                    )}
                </div>
                <div className="p-6 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                        <h2 className="text-xl font-bold text-white tracking-tight">{restaurant.name}</h2>
                        <span className="text-emerald-400 text-[10px] font-black uppercase tracking-widest text-right ml-2">
                            {restaurant.cuisineType || 'Eco-Responsable'}
                        </span>
                    </div>
                    <div className="mt-auto flex items-center gap-4 text-white/40 text-[11px] font-bold uppercase tracking-wider">
                        <div className="flex items-center gap-1">
                            <Clock size={14} /> {restaurant.preparationTimeAvgMin || '20'} min
                        </div>
                        <span>•</span>
                        <span>Livraison dès {formatPrice(calculateDeliveryFee(0))}</span>
                    </div>
                </div>
            </motion.div>
        </Link>
    );
};
