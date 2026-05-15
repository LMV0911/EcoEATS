import React from 'react';
import { motion } from 'framer-motion';
import { X, Save } from 'lucide-react';

interface Dish {
    id: string;
    name: string;
    price: number;
    isAvailable: boolean;
    stock: number;
    description: string;
    imageUrl?: string;
}

interface DishModalProps {
    isOpen: boolean;
    onClose: () => void;
    isEditing: boolean;
    currentDish: Partial<Dish>;
    setCurrentDish: (dish: Partial<Dish>) => void;
    onSave: (e: React.FormEvent) => void;
    onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const DishModal: React.FC<DishModalProps> = ({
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative w-full max-w-xl bg-[#1a1a1a] border border-white/10 rounded-4xl shadow-2xl overflow-hidden p-8"
            >
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-3xl font-black text-white tracking-tighter">
                        {isEditing ? 'Modifier le plat' : 'Nouveau plat'}
                    </h2>
                    <button onClick={onClose} className="text-white/20 hover:text-white transition-colors" title="Fermer">
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={onSave} className="space-y-6">
                    <div className="space-y-1.5">
                        <label htmlFor="dish-name" className="text-[10px] font-black uppercase text-white/40 ml-1">Nom du plat</label>
                        <input 
                            id="dish-name"
                            required
                            value={currentDish.name}
                            onChange={e => setCurrentDish({...currentDish, name: e.target.value})}
                            className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none focus:border-blue-500 transition-colors"
                            placeholder="ex: Burger Signature"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <label htmlFor="dish-price" className="text-[10px] font-black uppercase text-white/40 ml-1">Prix (€)</label>
                            <input 
                                id="dish-price"
                                required
                                type="number"
                                step="0.01"
                                value={currentDish.price}
                                onChange={e => setCurrentDish({...currentDish, price: parseFloat(e.target.value)})}
                                className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none focus:border-blue-500 transition-colors"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label htmlFor="dish-stock-val" className="text-[10px] font-black uppercase text-white/40 ml-1">Quantité en Stock</label>
                            <input 
                                id="dish-stock-val"
                                required
                                type="number"
                                value={currentDish.stock || 0}
                                onChange={e => setCurrentDish({...currentDish, stock: parseInt(e.target.value)})}
                                className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none focus:border-blue-500 transition-colors"
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label htmlFor="dish-image" className="text-[10px] font-black uppercase text-white/40 ml-1">Image du plat</label>
                        <div className="flex flex-col gap-4">
                            <input 
                                id="dish-image"
                                type="file"
                                accept="image/*"
                                onChange={onFileUpload}
                                className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none focus:border-blue-500 transition-colors text-xs file:bg-white/10 file:border-0 file:text-white file:rounded-lg file:px-4 file:py-2 file:mr-4 file:font-black file:cursor-pointer"
                            />
                            <div className="flex items-center gap-4">
                                <span className="text-[10px] text-white/20 font-bold uppercase">Ou URL :</span>
                                <input 
                                    title="URL de l'image"
                                    value={currentDish.imageUrl || ''}
                                    onChange={e => setCurrentDish({...currentDish, imageUrl: e.target.value})}
                                    className="flex-1 bg-white/5 border border-white/10 p-3 rounded-xl text-white outline-none text-xs"
                                    placeholder="https://..."
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label htmlFor="dish-desc" className="text-[10px] font-black uppercase text-white/40 ml-1">Description</label>
                        <textarea 
                            id="dish-desc"
                            value={currentDish.description}
                            onChange={e => setCurrentDish({...currentDish, description: e.target.value})}
                            rows={3}
                            className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none focus:border-blue-500 transition-colors resize-none"
                            placeholder="Décrivez les saveurs de ce plat..."
                        />
                    </div>

                    <button 
                        type="submit"
                        className="w-full bg-white text-black py-5 rounded-2xl font-black text-lg hover:bg-white/90 transition-all flex items-center justify-center gap-2 mt-8"
                    >
                        <Save size={20} /> ENREGISTRER
                    </button>
                </form>
            </motion.div>
        </div>
    );
};
