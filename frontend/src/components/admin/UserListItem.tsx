import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, ShieldAlert, Edit2, Trash2, Power } from 'lucide-react';
import { User } from '@/core/domain/entities';

interface UserListItemProps {
    user: User;
    index: number;
    onEdit: (user: User) => void;
    onToggleStatus: (id: string, currentStatus: boolean) => void;
    onDelete: (id: string) => void;
}

export const UserListItem: React.FC<UserListItemProps> = ({ 
    user, 
    index, 
    onEdit, 
    onToggleStatus, 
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
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${user.isActive ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                    {user.isActive ? <ShieldCheck size={24} /> : <ShieldAlert size={24} />}
                </div>
                <div>
                    <h3 className="text-lg font-bold text-white">{user.email}</h3>
                    <div className="flex gap-2 mt-1">
                        <span className="text-[10px] font-black uppercase bg-white/5 text-white/40 px-2 py-0.5 rounded">{user.role}</span>
                        <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${user.isActive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>{user.isActive ? 'ACTIF' : 'INACTIF'}</span>
                    </div>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <button 
                    onClick={() => onEdit(user)} 
                    className="p-3 bg-white/5 text-white/40 hover:text-blue-400 hover:bg-blue-400/10 rounded-xl transition-all"
                    title="Modifier"
                >
                    <Edit2 size={18} />
                </button>
                <button 
                    onClick={() => onToggleStatus(user.id, user.isActive)} 
                    className={`p-3 rounded-xl transition-all ${user.isActive ? 'text-red-400 hover:bg-red-400/10' : 'text-emerald-400 hover:bg-emerald-400/10'}`}
                    title={user.isActive ? 'Désactiver' : 'Activer'}
                >
                    <Power size={18} />
                </button>
                <button 
                    onClick={() => onDelete(user.id)} 
                    className="p-3 bg-white/5 text-white/40 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
                    title="Supprimer"
                >
                    <Trash2 size={18} />
                </button>
            </div>
        </motion.div>
    );
};
