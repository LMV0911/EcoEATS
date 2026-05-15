import React from 'react';
import { Bike, Car } from 'lucide-react';

interface VehicleStatusProps {
    vehicle: 'bike' | 'car' | 'scooter';
    setVehicle: (v: 'bike' | 'car' | 'scooter') => void;
    isAvailable: boolean;
    setIsAvailable: (a: boolean) => void;
}

export const VehicleStatus: React.FC<VehicleStatusProps> = ({ 
    vehicle, 
    setVehicle, 
    isAvailable, 
    setIsAvailable 
}) => {
    return (
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col justify-between">
            <div className="flex justify-between items-center mb-4">
                <span className="text-white/40 text-xs font-bold uppercase">Véhicule</span>
                <div className="flex gap-2">
                    <button 
                        onClick={() => setVehicle('bike')} 
                        className={`p-2 rounded-lg transition-all ${vehicle === 'bike' ? 'bg-emerald-500 text-black' : 'bg-white/5 text-white/40'}`}
                        title="Vélo"
                    >
                        <Bike size={16}/>
                    </button>
                    <button 
                        onClick={() => setVehicle('car')} 
                        className={`p-2 rounded-lg transition-all ${vehicle === 'car' ? 'bg-emerald-500 text-black' : 'bg-white/5 text-white/40'}`}
                        title="Voiture"
                    >
                        <Car size={16}/>
                    </button>
                </div>
            </div>
            <div className="flex justify-between items-center">
                <span className="text-white/40 text-xs font-bold uppercase">Disponibilité</span>
                <button 
                    onClick={() => setIsAvailable(!isAvailable)}
                    className={`px-4 py-1.5 rounded-full text-[10px] font-black transition-all border ${
                        isAvailable 
                        ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' 
                        : 'bg-red-500/20 text-red-400 border-red-500/30'
                    }`}
                >
                    {isAvailable ? 'EN LIGNE' : 'HORS LIGNE'}
                </button>
            </div>
        </div>
    );
};
