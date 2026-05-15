import React from 'react';
import { motion } from 'framer-motion';
import { X, Save } from 'lucide-react';

interface Dish {
    id: string;
    name: string;
    description: string;
    price: number;
    imageUrl?: string;
}

interface AdminDishModalProps {
    isOpen: boolean;
    onClose: () => void;
    isEditing: boolean;
    currentDish: Partial<Dish>;
    setCurrentDish: (dish: Partial<Dish>) => void;
    onSave: (e: React.FormEvent) => void;
    onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const AdminDishModal: React.FC<AdminDishModalProps> = ({
    isOpen,
    onClose,
    isEditing,
    currentDish,
    setCurrentDish,
    onSave,
    onFileUpload
}) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#1a1a1a] p-8 rounded-4xl border border-white/10 w-full max-w-lg relative"
            >
                <button onClick={onClose} className="absolute top-6 right-6 text-white/20 hover:text-white" title="Fermer">
                    <X />
                </button>
                <h2 className="text-2xl font-black text-white mb-6 uppercase tracking-tighter">
                    {isEditing ? 'Modifier Plat' : 'Nouveau Plat'}
                </h2>
                <form onSubmit={onSave} className="space-y-4">
                    <div className="space-y-1">
                        <label htmlFor="admin-dish-name" className="text-[10px] font-bold text-white/40 ml-1 uppercase">Nom du plat</label>
                        <input 
                            id="admin-dish-name"
                            required 
                            placeholder="Nom du plat" 
                            value={currentDish.name || ''} 
                            onChange={e => setCurrentDish({...currentDish, name: e.target.value})} 
                            className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none focus:border-white/30 transition-all" 
                        />
                    </div>
                    <div className="space-y-1">
                        <label htmlFor="admin-dish-price" className="text-[10px] font-bold text-white/40 ml-1 uppercase">Prix (€)</label>
                        <input 
                            id="admin-dish-price"
                            required 
                            type="number" 
                            step="0.01" 
                            placeholder="Prix (€)" 
                            value={currentDish.price || ''} 
                            onChange={e => setCurrentDish({...currentDish, price: parseFloat(e.target.value)})} 
                            className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none focus:border-white/30 transition-all" 
                        />
                    </div>
                    <div className="space-y-1">
                        <label htmlFor="admin-dish-image" className="text-[10px] font-bold text-white/40 ml-1 uppercase">Image du plat</label>
                        <input 
                            id="admin-dish-image"
                            type="file" 
                            accept="image/*" 
                            onChange={onFileUpload} 
                            className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none text-xs file:bg-white/10 file:border-0 file:text-white file:rounded-lg file:px-4 file:py-2 file:mr-4 file:font-black file:cursor-pointer" 
                        />
                        <input 
                            title="URL de l'image"
                            placeholder="Ou URL de l'image" 
                            value={currentDish.imageUrl || ''} 
                            onChange={e => setCurrentDish({...currentDish, imageUrl: e.target.value})} 
                            className="w-full bg-white/5 border border-white/10 p-2 rounded-xl text-white outline-none text-[10px]" 
                        />
                    </div>
                    <div className="space-y-1">
                        <label htmlFor="admin-dish-desc" className="text-[10px] font-bold text-white/40 ml-1 uppercase">Description</label>
                        <textarea 
                            id="admin-dish-desc"
                            placeholder="Description" 
                            value={currentDish.description || ''} 
                            onChange={e => setCurrentDish({...currentDish, description: e.target.value})} 
                            className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none h-32 resize-none focus:border-white/30 transition-all" 
                        />
                    </div>
                    <button type="submit" className="w-full bg-white text-black py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-white/90 active:scale-95 transition-all">
                        <Save size={18} /> ENREGISTRER
                    </button>
                </form>
            </motion.div>
        </div>
    );
};
