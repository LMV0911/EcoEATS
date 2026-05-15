import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { Order } from '@/core/domain/entities';
import { formatPrice } from '@/core/domain/logic';
import { AddressInfo } from './AddressInfo';
import { DeliveryMap } from './DeliveryMap';

interface DeliveryOfferCardProps {
    order: Order;
    courierLocation: { lat: number; lng: number };
    vehicle: 'bike' | 'car' | 'scooter';
    hasActiveDelivery: boolean;
    isExpert: boolean;
    onAccept: (id: string) => void;
    onComplete: (id: string) => void;
}

export const DeliveryOfferCard: React.FC<DeliveryOfferCardProps> = ({
    order,
    courierLocation,
    vehicle,
    hasActiveDelivery,
    isExpert,
    onAccept,
    onComplete
}) => {
    const isBlocked = hasActiveDelivery && !isExpert;
    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/10 border border-white/20 rounded-3xl p-6 shadow-xl"
        >
            <div className="flex justify-between items-start mb-6">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <span className="bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">URGENT</span>
                        <span className="text-white/40 text-xs font-mono">#{order.id}</span>
                    </div>
                    <h4 className="text-xl font-bold text-white">{order.restaurantName || 'Restaurant Inconnu'}</h4>
                    <p className="text-emerald-400 text-sm font-bold">Client: {order.customerName || 'Inconnu'}</p>
                </div>
                <div className="text-right">
                    <p className="text-emerald-400 text-2xl font-black">{formatPrice(order.deliveryFee)}</p>
                    <p className="text-white/40 text-[10px] uppercase">Gains estimés</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <AddressInfo 
                    pickupAddress={order.restaurantAddress || order.restaurantName || ''} 
                    deliveryAddress={order.deliveryAddress || ''} 
                />
                <DeliveryMap 
                    order={order} 
                    courierLocation={courierLocation} 
                    vehicle={vehicle} 
                />
            </div>

            {order.status === 'ready' ? (
                <div>
                    <button 
                        onClick={() => onAccept(order.id)}
                        disabled={isBlocked}
                        className={`w-full py-4 rounded-2xl font-black transition-transform shadow-xl ${
                            isBlocked 
                            ? 'bg-white/20 text-white/50 cursor-not-allowed' 
                            : 'bg-white text-black hover:bg-white/90 active:scale-95'
                        }`}
                    >
                        ACCEPTER LA LIVRAISON
                    </button>
                    {isBlocked && (
                        <p className="text-red-400 text-xs text-center mt-2">Vous devez d&apos;abord terminer votre livraison en cours.</p>
                    )}
                    {hasActiveDelivery && isExpert && (
                        <p className="text-yellow-400 text-xs text-center mt-2 font-bold">★ Expert — Cumul possible si même restaurant</p>
                    )}
                </div>
            ) : (
                <button 
                    onClick={() => onComplete(order.id)}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-4 rounded-2xl font-black transition-transform active:scale-95 shadow-xl flex items-center justify-center gap-2"
                >
                    <CheckCircle size={20} /> MARQUER COMME LIVRÉE
                </button>
            )}
        </motion.div>
    );
};
