import React from 'react';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';

interface AddressItemProps {
    type: 'pickup' | 'delivery';
    address: string;
    label: string;
}

const AddressItem: React.FC<AddressItemProps> = ({ type, address, label }) => {
    const Icon = type === 'pickup' ? MapPin : Navigation;
    const iconColor = type === 'pickup' ? 'text-blue-400' : 'text-orange-400';
    const bgColor = type === 'pickup' ? 'bg-blue-500/20' : 'bg-orange-500/20';

    return (
        <div className="flex items-start gap-3 bg-white/5 p-4 rounded-2xl relative group">
            <Icon className={`${iconColor} mt-1`} size={18} />
            <div className="flex-1">
                <p className="text-white/30 text-[10px] uppercase font-bold tracking-widest">{label}</p>
                <p className="text-white text-sm font-bold">{address}</p>
            </div>
            <a 
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address || '')}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className={`absolute right-4 top-1/2 -translate-y-1/2 p-2 ${bgColor} ${iconColor} rounded-lg opacity-0 group-hover:opacity-100 transition-all`}
                title="Naviguer"
            >
                <ExternalLink size={14} />
            </a>
        </div>
    );
};

interface AddressInfoProps {
    pickupAddress: string;
    deliveryAddress: string;
}

export const AddressInfo: React.FC<AddressInfoProps> = ({ pickupAddress, deliveryAddress }) => {
    return (
        <div className="space-y-3">
            <AddressItem type="pickup" address={pickupAddress} label="1. Enlèvement (Restaurant)" />
            <AddressItem type="delivery" address={deliveryAddress} label="2. Livraison (Client)" />
        </div>
    );
};
