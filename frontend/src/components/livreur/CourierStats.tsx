'use client';
import React from 'react';
import { Wallet, Star } from 'lucide-react';
import { formatPrice } from '@/core/domain/logic';

interface CourierStatsProps {
    earnings: number;
    isExpert: boolean;
}

export const CourierStats: React.FC<CourierStatsProps> = ({ earnings, isExpert }) => {
    return (
        <div className="md:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-orange-500/20 rounded-2xl flex items-center justify-center">
                        <Wallet className="text-orange-400" size={32} />
                    </div>
                    <div>
                        <p className="text-white/40 text-sm font-medium uppercase tracking-widest">Portefeuille Virtuel</p>
                        <h2 className="text-4xl font-bold text-white">{formatPrice(earnings)}</h2>
                    </div>
                </div>

                {/* Badge Livreur Expert */}
                {isExpert ? (
                    <div className="flex flex-col items-end gap-1">
                        <div className="flex items-center gap-1.5 bg-yellow-400/10 border border-yellow-400/30 px-3 py-1.5 rounded-xl">
                            <Star size={14} className="text-yellow-400 fill-yellow-400" />
                            <span className="text-yellow-400 font-black text-xs uppercase tracking-wider">Expert</span>
                        </div>
                        <p className="text-white/30 text-[10px] font-bold uppercase tracking-wider">Cumul 2 livraisons</p>
                    </div>
                ) : (
                    <div className="flex flex-col items-end gap-1">
                        <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-xl">
                            <span className="text-white/30 font-black text-xs uppercase tracking-wider">Standard</span>
                        </div>
                        <p className="text-white/20 text-[10px] font-bold uppercase tracking-wider">1 livraison max</p>
                    </div>
                )}
            </div>
        </div>
    );
};
