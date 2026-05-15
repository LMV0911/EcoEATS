'use client';

import RestaurateurView from '@/components/RestaurateurView';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import { Store } from 'lucide-react';

interface Restaurant {
    id: string;
    name: string;
}

export default function RestaurateurPage() {
    const { user, isLoading } = useAuth();
    const router = useRouter();
    const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
    const [selectedRestaurantId, setSelectedRestaurantId] = useState<string | null>(null);

    useEffect(() => {
        if (!isLoading && (!user || user.role !== 'restaurant_admin')) {
            router.push('/login');
        }
    }, [user, isLoading, router]);

    useEffect(() => {
        if (user && user.role === 'restaurant_admin') {
            const token = localStorage.getItem('ecoeats-token');
            fetch(`http://localhost:3001/api/users/${user.id}/restaurants`, {
                headers: { 'Authorization': `Bearer ${token}` }
            })
                .then(res => res.json())
                .then(data => {
                    const restaurantsData = Array.isArray(data) ? data : [];
                    setRestaurants(restaurantsData);
                    if (restaurantsData.length > 0) {
                        setSelectedRestaurantId(restaurantsData[0].id);
                    }
                })
                .catch(err => console.error('Error fetching restaurants:', err));
        }
    }, [user]);

    if (isLoading || !user) return null;

    return (
        <div className="min-h-screen bg-[#050505]">
            <Navbar />
            <main className="py-12 max-w-7xl mx-auto px-6">
                {restaurants.length > 1 && (
                    <div className="mb-8 flex items-center gap-4 bg-white/5 border border-white/10 p-4 rounded-2xl">
                        <Store className="text-emerald-400" size={24} />
                        <div>
                            <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-1">Sélectionner un restaurant</p>
                            <select 
                                title="Sélectionner un restaurant"
                                className="bg-transparent text-white font-bold text-xl outline-none border-b border-white/20 pb-1 cursor-pointer"
                                value={selectedRestaurantId || ''}
                                onChange={(e) => setSelectedRestaurantId(e.target.value)}
                            >
                                {restaurants.map(r => (
                                    <option key={r.id} value={r.id} className="bg-black text-white">{r.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                )}
                
                {selectedRestaurantId ? (
                    <RestaurateurView restaurantId={selectedRestaurantId} />
                ) : (
                    <div className="text-white/40 text-center py-20 font-black uppercase tracking-widest border border-dashed border-white/10 rounded-4xl">
                        Aucun restaurant assigné à ce compte.
                    </div>
                )}
            </main>
        </div>
    );
}
