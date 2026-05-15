import React from 'react';
import { motion } from 'framer-motion';
import { X, Save } from 'lucide-react';
import { Restaurant } from '@/core/domain/entities';

interface RestaurantModalProps {
    isOpen: boolean;
    onClose: () => void;
    isEditing: boolean;
    currentResto: Partial<Restaurant> & { ownerEmail?: string };
    setCurrentResto: (resto: Partial<Restaurant> & { ownerEmail?: string }) => void;
    onSave: (e: React.FormEvent) => void;
    onFileUpload: (e: React.ChangeEvent<HTMLInputElement>, type: 'user' | 'resto') => void;
}

export const RestaurantModal: React.FC<RestaurantModalProps> = ({
    isOpen,
    onClose,
    isEditing,
    currentResto,
    setCurrentResto,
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
                    {isEditing ? 'Modifier Restaurant' : 'Nouveau Restaurant'}
                </h2>
                <form onSubmit={onSave} className="space-y-4">
                    <div className="space-y-1">
                        <label htmlFor="resto-name" className="text-[10px] font-bold text-white/40 ml-1">NOM DU RESTAURANT</label>
                        <input 
                            id="resto-name"
                            required 
                            placeholder="Nom du restaurant" 
                            value={currentResto.name || ''} 
                            onChange={e => setCurrentResto({...currentResto, name: e.target.value})} 
                            className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none focus:border-white/30" 
                        />
                    </div>
                    <div className="space-y-1">
                        <label htmlFor="resto-cuisine" className="text-[10px] font-bold text-white/40 ml-1">TYPE DE CUISINE</label>
                        <input 
                            id="resto-cuisine"
                            placeholder="Type de cuisine" 
                            value={currentResto.cuisineType || ''} 
                            onChange={e => setCurrentResto({...currentResto, cuisineType: e.target.value})} 
                            className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none focus:border-white/30" 
                        />
                    </div>
                    <div className="space-y-1">
                        <label htmlFor="resto-image" className="text-[10px] font-bold text-white/40 ml-1">IMAGE DU RESTAURANT</label>
                        <input 
                            id="resto-image"
                            type="file" 
                            accept="image/*" 
                            onChange={e => onFileUpload(e, 'resto')} 
                            className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none text-xs file:bg-white/10 file:border-0 file:text-white file:rounded-lg file:px-4 file:py-2 file:mr-4 file:font-black file:cursor-pointer" 
                        />
                        <input 
                            title="URL de l'image"
                            placeholder="Ou URL de l'image" 
                            value={currentResto.imageUrl || ''} 
                            onChange={e => setCurrentResto({...currentResto, imageUrl: e.target.value})} 
                            className="w-full bg-white/5 border border-white/10 p-2 rounded-xl text-white outline-none text-[10px]" 
                        />
                    </div>
                    <div className="space-y-1">
                        <label htmlFor="resto-owner" className="text-[10px] font-bold text-white/40 ml-1">EMAIL DU PROPRIÉTAIRE</label>
                        <input 
                            id="resto-owner"
                            required 
                            placeholder="Email du propriétaire" 
                            value={currentResto.ownerEmail || ''} 
                            onChange={e => setCurrentResto({...currentResto, ownerEmail: e.target.value})} 
                            className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none focus:border-white/30" 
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
