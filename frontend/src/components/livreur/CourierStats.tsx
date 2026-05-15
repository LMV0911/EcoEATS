import React from 'react';
import { Wallet } from 'lucide-react';
import { formatPrice } from '@/core/domain/logic';

interface CourierStatsProps {
    earnings: number;
}

export const CourierStats: React.FC<CourierStatsProps> = ({ earnings }) => {
    return (
        <div className="md:col-span-2 flex items-center gap-6 bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl">
            <div className="w-16 h-16 bg-orange-500/20 rounded-2xl flex items-center justify-center">
                <Wallet className="text-orange-400" size={32} />
            </div>
            <div>
                <p className="text-white/40 text-sm font-medium uppercase tracking-widest">Portefeuille Virtuel</p>
                <h2 className="text-4xl font-bold text-white">{formatPrice(earnings)}</h2>
            </div>
        </div>
    );
};
