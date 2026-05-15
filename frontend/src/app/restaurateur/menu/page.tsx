'use client';

import Navbar from '@/components/Navbar';
import { AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { DishListItem } from '@/components/restaurateur/DishListItem';
import { DishModal } from '@/components/restaurateur/DishModal';

interface Dish {
    id: string;
    name: string;
    price: number;
    isAvailable: boolean;
    stock: number;
    description: string;
    imageUrl?: string;
}

interface Restaurant {
    id: string;
    name: string;
    status: string;
}

export default function MenuManagementPage() {
    const { user } = useAuth();
    const [dishes, setDishes] = useState<Dish[]>([]);
    const [myRestaurants, setMyRestaurants] = useState<Restaurant[]>([]);
    const [restaurantId, setRestaurantId] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentDish, setCurrentDish] = useState<Partial<Dish>>({
        name: '',
        price: 0,
        isAvailable: true,
        description: ''
    });
    const [isEditing, setIsEditing] = useState(false);

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('image', file);

        try {
            const res = await fetch('http://localhost:3001/api/upload', {
                method: 'POST',
                body: formData
            });
            const data = await res.json();
            setCurrentDish({ ...currentDish, imageUrl: data.imageUrl });
        } catch (err) {
            console.error('Upload failed', err);
        }
    };

    const fetchDishes = (rId: string) => {
        setLoading(true);
        const token = localStorage.getItem('ecoeats-token');
        fetch(`http://localhost:3001/api/restaurants/${rId}/dishes`, {
            headers: { 'Authorization': `Bearer ${token}` }
        })
            .then(res => res.json())
            .then(data => {
                setDishes(Array.isArray(data) ? data : []);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    };

    useEffect(() => {
        if (user) {
            // Trouve tous les restaurants du restaurateur
            const token = localStorage.getItem('ecoeats-token');
            fetch(`http://localhost:3001/api/users/${user.id}/restaurants`, {
                headers: { 'Authorization': `Bearer ${token}` }
            })
                .then(res => res.json())
                .then(data => {
                    setMyRestaurants(Array.isArray(data) ? data : []);
                    if (data && data.length > 0) {
                        const rId = data[0].id;
                        setRestaurantId(rId);
                        fetchDishes(rId);
                    } else {
                        setLoading(false);
                    }
                })
                .catch(err => {
                    console.error(err);
                    setLoading(false);
                });
        }
    }, [user]);

    const handleRestaurantChange = (id: string) => {
        setRestaurantId(id);
        fetchDishes(id);
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!restaurantId) return;

        const method = isEditing ? 'PUT' : 'POST';
        const url = isEditing 
            ? `http://localhost:3001/api/dishes/${currentDish.id}` 
            : 'http://localhost:3001/api/dishes';

        const token = localStorage.getItem('ecoeats-token');
        const response = await fetch(url, {
            method,
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                ...currentDish,
                restaurantId: restaurantId,
                categoryId: '1', // Default category for demo
            })
        });

        if (response.ok) {
            setIsModalOpen(false);
            fetchDishes(restaurantId);
        }
    };

    const handleDelete = async (id: string) => {
        if (!restaurantId) return;
        if (confirm('Êtes-vous sûr de vouloir supprimer ce plat ?')) {
            const token = localStorage.getItem('ecoeats-token');
            const response = await fetch(`http://localhost:3001/api/dishes/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok) {
                fetchDishes(restaurantId);
            }
        }
    };

    const openAddModal = () => {
        setCurrentDish({ name: '', price: 0, isAvailable: true, stock: 10, description: '' });
        setIsEditing(false);
        setIsModalOpen(true);
    };

    const toggleRestaurantStatus = async () => {
        if (!restaurantId) return;
        const currentResto = myRestaurants.find(r => r.id === restaurantId);
        if (!currentResto) return;

        const newStatus = currentResto.status === 'active' ? 'inactive' : 'active';
        
        const token = localStorage.getItem('ecoeats-token');
        await fetch(`http://localhost:3001/api/restaurants/${restaurantId}/status`, {
            method: 'PATCH',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ status: newStatus })
        });

        // Update local state
        setMyRestaurants(myRestaurants.map(r => r.id === restaurantId ? { ...r, status: newStatus } : r));
    };

    const currentRestaurant = myRestaurants.find(r => r.id === restaurantId);

    const openEditModal = (dish: Dish) => {
        setCurrentDish(dish);
        setIsEditing(true);
        setIsModalOpen(true);
    };

    return (
        <div className="min-h-screen bg-[#050505]">
            <Navbar />
            <main className="max-w-7xl mx-auto px-6 py-12">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                    <div className="flex-1">
                        <h1 className="text-4xl font-black text-white mb-2 tracking-tighter">Gestion du Menu</h1>
                        <p className="text-white/40">Administration des plats de l&apos;établissement.</p>
                        
                        {myRestaurants.length > 0 && (
                            <div className="mt-6 flex flex-wrap items-center gap-4">
                                <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-2 pl-4 rounded-2xl w-fit">
                                    <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">Établissement</span>
                                    <select 
                                        title="Choisir un restaurant"
                                        value={restaurantId || ''} 
                                        onChange={(e) => handleRestaurantChange(e.target.value)}
                                        className="bg-transparent text-white font-bold outline-none cursor-pointer"
                                    >
                                        {myRestaurants.map(r => (
                                            <option key={r.id} value={r.id} className="bg-[#1a1a1a]">{r.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <button 
                                    onClick={toggleRestaurantStatus}
                                    className={`px-6 py-3 rounded-2xl font-black text-xs transition-all border ${
                                        currentRestaurant?.status === 'active' 
                                        ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20' 
                                        : 'bg-red-500/10 border-red-500/20 text-red-400 hover:bg-red-500/20'
                                    }`}
                                >
                                    {currentRestaurant?.status === 'active' ? '● OUVERT' : '○ FERMÉ (Cliquer pour ouvrir)'}
                                </button>
                            </div>
                        )}
                    </div>
                    <button 
                        onClick={openAddModal}
                        disabled={!restaurantId}
                        className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 disabled:bg-white/5 disabled:text-white/20 text-white px-6 py-4 rounded-2xl font-black transition-all shadow-lg shadow-emerald-500/20"
                    >
                        <Plus size={20} /> AJOUTER UN PLAT
                    </button>
                </div>

                {loading ? (
                    <div className="text-white/40 text-center py-20 font-black">CHARGEMENT DU MENU...</div>
                ) : (
                    <div className="grid grid-cols-1 gap-4">
                        {dishes.map((item, i) => (
                            <DishListItem 
                                key={item.id}
                                item={item}
                                index={i}
                                onEdit={openEditModal}
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>
                )}
            </main>

            <AnimatePresence>
                <DishModal 
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    isEditing={isEditing}
                    currentDish={currentDish}
                    setCurrentDish={setCurrentDish}
                    onSave={handleSave}
                    onFileUpload={handleFileUpload}
                />
            </AnimatePresence>
        </div>
    );
}
