import React from 'react';
import Image from 'next/image';
import { Compass } from 'lucide-react';
import { calculateDistance, calculateEstimatedTime } from '@/core/domain/logic';

interface DeliveryMapProps {
    order: {
        restaurantLat?: number;
        restaurantLng?: number;
        deliveryLat?: number;
        deliveryLng?: number;
    };
    courierLocation: { lat: number; lng: number };
    vehicle: 'bike' | 'car' | 'scooter';
}

export const DeliveryMap: React.FC<DeliveryMapProps> = ({ order, courierLocation, vehicle }) => {
    const totalDistance = order.restaurantLat && order.restaurantLng && order.deliveryLat && order.deliveryLng 
        ? calculateDistance(order.restaurantLat, order.restaurantLng, order.deliveryLat, order.deliveryLng) + calculateDistance(courierLocation.lat, courierLocation.lng, order.restaurantLat, order.restaurantLng)
        : 2.4;

    const estimatedTime = order.restaurantLat && order.restaurantLng && order.deliveryLat && order.deliveryLng 
        ? calculateEstimatedTime(totalDistance, vehicle as 'bike' | 'car')
        : 8;

    return (
        <div className="bg-[#0f0f0f] border border-white/5 rounded-2xl overflow-hidden relative min-h-37.5">
            <Image 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=400&q=20" 
                fill
                className="object-cover opacity-30 grayscale" 
                alt="Map Simulation" 
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="bg-black/80 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 flex items-center gap-3">
                    <Compass className="text-emerald-400 animate-pulse" size={20} />
                    <div>
                        <p className="text-[10px] text-white/40 font-bold uppercase">Distance (Totale)</p>
                        <p className="text-white font-black text-lg">{totalDistance.toFixed(1)} km</p>
                    </div>
                </div>
                <div className="mt-2 text-[10px] text-emerald-400 font-black uppercase tracking-widest bg-emerald-400/10 px-2 py-0.5 rounded">
                    ~{estimatedTime} min ({vehicle === 'bike' ? 'Vélo' : 'Auto'})
                </div>
            </div>
        </div>
    );
};
