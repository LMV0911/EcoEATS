import React from 'react';
import { MapPin, Utensils } from 'lucide-react';

interface Order {
    id: string;
    restaurantId: string;
    restaurantName?: string;
    restaurantAddress?: string;
    deliveryAddress?: string;
}

interface OrderDeliveryInfoProps {
    order: Order;
}

export const OrderDeliveryInfo: React.FC<OrderDeliveryInfoProps> = ({ order }) => {
    return (
        <div className="bg-white/5 border border-white/10 p-6 rounded-4xl">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <MapPin className="text-blue-400" /> Informations de livraison
            </h2>
            <div className="space-y-4 text-sm text-white/70">
                <div>
                    <span className="block text-white/40 text-xs font-bold uppercase mb-1">Restaurant</span>
                    <div className="flex items-center gap-2 text-white">
                        <Utensils size={14} className="text-emerald-500" />
                        {order.restaurantName || `Restaurant ${order.restaurantId}`}
                    </div>
                    <div className="ml-5 mt-1">{order.restaurantAddress || 'Adresse non spécifiée'}</div>
                </div>
                <div className="pt-4 border-t border-white/10">
                    <span className="block text-white/40 text-xs font-bold uppercase mb-1">Livraison à</span>
                    <div className="text-white">
                        {order.deliveryAddress || 'Adresse non trouvée'}
                    </div>
                </div>
            </div>
        </div>
    );
};
