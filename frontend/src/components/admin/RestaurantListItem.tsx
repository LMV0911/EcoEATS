import React from 'react';
import { motion } from 'framer-motion';
import { Store, Edit2, Trash2 } from 'lucide-react';
import { Restaurant } from '@/core/domain/entities';

interface RestaurantListItemProps {
    restaurant: Restaurant;
    index: number;
    onEdit: (resto: Restaurant) => void;
    onDelete: (id: string) => void;
}

export const RestaurantListItem: React.FC<RestaurantListItemProps> = ({ 
    restaurant, 
    index, 
    onEdit, 
    onDelete 
}) => {
    return (
        <motion.div 
            initial={{ opacity: 0, x: -20 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ delay: index * 0.03 }} 
            className="bg-white/5 border border-white/10 p-5 rounded-3xl flex items-center justify-between group hover:bg-white/10 transition-all"
        >
            <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-blue-500/20 text-blue-400 rounded-2xl flex items-center justify-center">
                    <Store size={24} />
                </div>
                <div>
                    <h3 className="text-lg font-bold text-white">{restaurant.name}</h3>
                    <div className="flex flex-col">
                        <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">{restaurant.cuisineType || 'Cuisine variée'}</p>
                        <p className="text-emerald-400 text-[10px] font-bold mt-1 opacity-70 group-hover:opacity-100 transition-opacity">PROPRIÉTAIRE: {restaurant.ownerEmail || 'Non défini'}</p>
                    </div>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <a 
                    href={`/admin/menu/${restaurant.id}`} 
                    className="px-4 py-2 bg-emerald-600/10 text-emerald-400 hover:bg-emerald-600 hover:text-white rounded-xl text-[10px] font-black uppercase transition-all"
                >
                    Gérer le Menu
                </a>
                <button 
                    onClick={() => onEdit(restaurant)} 
                    className="p-3 bg-white/5 text-white/40 hover:text-blue-400 hover:bg-blue-400/10 rounded-xl transition-all"
                    title="Modifier"
                >
                    <Edit2 size={18} />
                </button>
                <button 
                    onClick={() => onDelete(restaurant.id)} 
                    className="p-3 bg-white/5 text-white/40 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
                    title="Supprimer"
                >
                    <Trash2 size={18} />
                </button>
            </div>
        </motion.div>
    );
};
