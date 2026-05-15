import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Edit2, Trash2 } from 'lucide-react';

interface Dish {
    id: string;
    name: string;
    description: string;
    price: number;
    imageUrl?: string;
}

interface AdminDishCardProps {
    dish: Dish;
    index: number;
    onEdit: (dish: Dish) => void;
    onDelete: (id: string) => void;
}

export const AdminDishCard: React.FC<AdminDishCardProps> = ({ 
    dish, 
    index, 
    onEdit, 
    onDelete 
}) => {
    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: index * 0.05 }} 
            className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden group hover:border-white/20 transition-all"
        >
            <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-black text-white leading-tight">{dish.name}</h3>
                    <span className="bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-xs font-black">{dish.price}€</span>
                </div>
                {dish.imageUrl && (
                    <div className="mb-4 h-32 rounded-xl overflow-hidden bg-white/5 relative">
                        <Image 
                            src={dish.imageUrl} 
                            alt={dish.name} 
                            fill 
                            sizes="128px"
                            className="object-cover opacity-80" 
                        />
                    </div>
                )}
                <p className="text-white/40 text-sm mb-6 line-clamp-2">{dish.description}</p>
                <div className="flex gap-2">
                    <button 
                        onClick={() => onEdit(dish)} 
                        className="flex-1 bg-white/5 hover:bg-white/10 text-white py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all"
                        title="Modifier"
                    >
                        <Edit2 size={14} /> MODIFIER
                    </button>
                    <button 
                        onClick={() => onDelete(dish.id)} 
                        className="p-3 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white rounded-xl transition-all"
                        title="Supprimer"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
            </div>
        </motion.div>
    );
};
