import React from 'react';
import { motion } from 'framer-motion';
import { X, Save } from 'lucide-react';
import { User } from '@/core/domain/entities';

interface UserModalProps {
    isOpen: boolean;
    onClose: () => void;
    isEditing: boolean;
    currentUser: Partial<User>;
    setCurrentUser: (user: Partial<User>) => void;
    onSave: (e: React.FormEvent) => void;
}

export const UserModal: React.FC<UserModalProps> = ({
    isOpen,
    onClose,
    isEditing,
    currentUser,
    setCurrentUser,
    onSave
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
                    {isEditing ? 'Modifier Utilisateur' : 'Nouvel Utilisateur'}
                </h2>
                <form onSubmit={onSave} className="space-y-4">
                    <div className="space-y-1">
                        <label htmlFor="user-email" className="text-[10px] font-bold text-white/40 ml-1">EMAIL</label>
                        <input 
                            id="user-email"
                            required 
                            placeholder="Email" 
                            value={currentUser.email || ''} 
                            onChange={e => setCurrentUser({...currentUser, email: e.target.value})} 
                            className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none focus:border-white/30" 
                        />
                    </div>
                    <div className="space-y-1">
                        <label htmlFor="user-phone" className="text-[10px] font-bold text-white/40 ml-1">TÉLÉPHONE</label>
                        <input 
                            id="user-phone"
                            placeholder="Téléphone" 
                            value={currentUser.phone || ''} 
                            onChange={e => setCurrentUser({...currentUser, phone: e.target.value})} 
                            className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none focus:border-white/30" 
                        />
                    </div>
                    <div className="space-y-1">
                        <label htmlFor="user-role" className="text-[10px] font-bold text-white/40 ml-1">RÔLE</label>
                        <select 
                            id="user-role"
                            title="Rôle de l'utilisateur" 
                            value={currentUser.role || 'customer'} 
                            onChange={e => setCurrentUser({...currentUser, role: e.target.value as User['role']})} 
                            className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none focus:border-white/30"
                        >
                            <option value="customer">Client</option>
                            <option value="restaurant_admin">Restaurateur</option>
                            <option value="courier">Livreur</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>
                    <button type="submit" className="w-full bg-white text-black py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-white/90 active:scale-95 transition-all">
                        <Save size={18} /> ENREGISTRER
                    </button>
                </form>
            </motion.div>
        </div>
    );
};
