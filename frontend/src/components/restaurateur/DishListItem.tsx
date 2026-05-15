import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Image as ImageIcon, Edit2, Trash2 } from 'lucide-react';

interface Dish {
    id: string;
    name: string;
    price: number;
    isAvailable: boolean;
    stock: number;
    description: string;
    imageUrl?: string;
}

interface DishListItemProps {
    item: Dish;
    index: number;
    onEdit: (item: Dish) => void;
    onDelete: (id: string) => void;
}

export const DishListItem: React.FC<DishListItemProps> = ({ 
    item, 
    index, 
    onEdit, 
    onDelete 
}) => {
    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white/5 border border-white/10 p-4 rounded-3xl flex items-center justify-between group hover:bg-white/10 transition-all"
        >
            <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center overflow-hidden relative">
                    {item.imageUrl ? (
                        <Image 
                            src={item.imageUrl} 
                            alt={item.name} 
                            fill 
                            sizes="64px"
                            className="object-cover" 
                        />
                    ) : (
                        <ImageIcon className="text-white/20" size={24} />
                    )}
                </div>
                <div>
                    <h3 className="text-xl font-bold text-white">{item.name}</h3>
                    <p className="text-white/40 text-xs uppercase tracking-widest font-bold">PLAT • {item.price.toFixed(2)}€</p>
                </div>
            </div>

            <div className="flex items-center gap-8">
                <div className="hidden md:block text-right">
                    <div className="text-white/40 text-[10px] font-bold uppercase mb-1">Disponibilité</div>
                    <div className={`font-black ${item.stock <= 0 ? 'text-red-400' : 'text-emerald-400'}`}>
                        {item.stock > 0 ? `${item.stock} EN STOCK` : 'ÉPUISÉ'}
                    </div>
                </div>
                <div className="flex gap-2">
                    <button 
                        onClick={() => onEdit(item)}
                        className="p-3 bg-white/5 text-white/40 hover:text-blue-400 hover:bg-blue-400/10 rounded-xl transition-all"
                        title="Modifier"
                    >
                        <Edit2 size={18} />
                    </button>
                    <button 
                        onClick={() => onDelete(item.id)}
                        className="p-3 bg-white/5 text-white/40 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
                        title="Supprimer"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
            </div>
        </motion.div>
    );
};
