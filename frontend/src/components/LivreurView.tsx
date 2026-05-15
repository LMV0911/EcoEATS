'use client';

import { Order } from '@/core/domain/entities';
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { CourierStats } from './livreur/CourierStats';
import { VehicleStatus } from './livreur/VehicleStatus';
import { DeliveryOfferCard } from './livreur/DeliveryOfferCard';

export default function LivreurView() {
    const { user } = useAuth();
    const [orders, setOrders] = useState<Order[]>([]);
    const [isAvailable, setIsAvailable] = useState(true);
    const [earnings, setEarnings] = useState(0);
    const [vehicle, setVehicle] = useState<'bike' | 'car' | 'scooter'>('bike');
    
    // Mock de la position actuelle du livreur (Paris Centre)
    const courierLocation = { lat: 48.8566, lng: 2.3522 };

    useEffect(() => {
        if (user) {
            const token = localStorage.getItem('ecoeats-token');
            fetch(`http://localhost:3001/api/couriers/${user.id}/earnings`, {
                headers: { 'Authorization': `Bearer ${token}` }
            })
                .then(res => res.json())
                .then(data => setEarnings(data.earnings || 0))
                .catch(err => console.error('Error fetching earnings:', err));
        }
    }, [user]);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const token = localStorage.getItem('ecoeats-token');
                const res = await fetch('http://localhost:3001/api/orders', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data: Order[] = await res.json();
                // On ne montre que les commandes prêtes à être récupérées
                setOrders(data.filter(o => o.status === 'ready' || o.status === 'picked_up'));
            } catch (err) {
                console.error(err);
            }
        };

        fetchOrders();
    }, []);

    const acceptDelivery = async (id: string) => {
        try {
            const token = localStorage.getItem('ecoeats-token');
            const res = await fetch(`http://localhost:3001/api/orders/${id}/status`, {
                method: 'PATCH',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ status: 'picked_up' })
            });
            if (res.ok) {
                setOrders(orders.map(o => o.id === id ? { ...o, status: 'picked_up' } : o));
            }
        } catch (err) {
            console.error('Error accepting delivery:', err);
        }
    };

    const completeDelivery = async (id: string) => {
        try {
            const token = localStorage.getItem('ecoeats-token');
            const res = await fetch(`http://localhost:3001/api/orders/${id}/status`, {
                method: 'PATCH',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ status: 'delivered' })
            });
            if (res.ok) {
                const order = orders.find(o => o.id === id);
                if (order) {
                    setEarnings(prev => prev + (order.deliveryFee || 0));
                }
                setOrders(orders.filter(o => o.id !== id));
            }
        } catch (err) {
            console.error('Error completing delivery:', err);
        }
    };

    const hasActiveDelivery = orders.some(o => o.status === 'picked_up');

    return (
        <div className="w-full max-w-4xl mx-auto p-6 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <CourierStats earnings={earnings} />
                <VehicleStatus 
                    vehicle={vehicle} 
                    setVehicle={setVehicle} 
                    isAvailable={isAvailable} 
                    setIsAvailable={setIsAvailable} 
                />
            </div>

            <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white mb-6">Propositions de livraison</h3>
                
                {orders.length === 0 ? (
                    <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
                        <p className="text-white/30">Aucune commande disponible pour le moment</p>
                    </div>
                ) : (
                    orders.map((order) => (
                        <DeliveryOfferCard 
                            key={order.id}
                            order={order}
                            courierLocation={courierLocation}
                            vehicle={vehicle}
                            hasActiveDelivery={hasActiveDelivery}
                            onAccept={acceptDelivery}
                            onComplete={completeDelivery}
                        />
                    ))
                )}
            </div>
        </div>
    );
}
